import { prepareEmail } from "../src/data/enquiry";

type ContactRequest = AsyncIterable<string> & {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  socket: { remoteAddress?: string };
  setEncoding(encoding: "utf8"): void;
};
type ContactResponse = {
  writeHead(status: number, headers: Record<string, string>): void;
  end(body: string): void;
};

function isRequestStream(request: unknown): request is ContactRequest {
  return typeof request === "object" && request !== null &&
    Symbol.asyncIterator in request && "headers" in request && "socket" in request &&
    "setEncoding" in request && typeof request.setEncoding === "function";
}

// Mount on /api/contact. Credentials stay in the server process.
export function contactHandler({ CONTACT_RESEND_API_KEY: key, CONTACT_FROM: from }: Record<string, string>) {
  const enabled = Boolean(key && from);
  const requests = new Map<string, { count: number; until: number }>();
  return async (req: unknown, res: ContactResponse) => {
    const send = (status: number, data = {}) => {
      res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      res.end(JSON.stringify(data));
    };
    if (!isRequestStream(req)) return send(400);
    if (req.method === "GET") return send(200, { enabled });
    if (req.method !== "POST") return send(405);
    if (!enabled) return send(503);
    if (String(req.headers["content-type"]).split(";")[0] !== "application/json") return send(415);
    if (req.headers["sec-fetch-site"] === "cross-site") return send(403);
    const address = req.socket.remoteAddress ?? "unknown";
    const now = Date.now();
    for (const [ip, entry] of requests) if (entry.until <= now) requests.delete(ip);
    const entry = requests.get(address) ?? { count: 0, until: now + 60000 };
    if (entry.count >= 5) return send(429);
    entry.count++;
    requests.set(address, entry);

    let mail;
    try {
      req.setEncoding("utf8");
      let body = "";
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 12000) return send(413);
      }
      mail = prepareEmail(JSON.parse(body));
      if (!mail) return send(400);
    } catch {
      return send(400);
    }
    try {
      const result = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
        body: JSON.stringify({ ...mail, from }),
        signal: AbortSignal.timeout(10000),
      });
      if (result.ok && (await result.json()).id) return send(200, { accepted: true });
    } catch {
      // Do not log personal details or provider errors.
    }
    return send(502);
  };
}
