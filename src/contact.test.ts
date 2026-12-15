import { contactHandler } from "../server/contact";
import { prepareEmail } from "./data/enquiry";

const enquiry = {
  name: "Sam", email: "sam@example.org", message: "Site survey & support",
  company: "", phone: "", website: "", consent: true,
};
const handler = contactHandler({ CONTACT_FROM: "test@example.com", CONTACT_RESEND_API_KEY: "fake" });
async function post(data: unknown) {
  const response = { writeHead: vi.fn(), end: vi.fn() };
  await handler({
    method: "POST", headers: { "content-type": "application/json" },
    setEncoding: vi.fn(), socket: { remoteAddress: "localhost" },
    async *[Symbol.asyncIterator]() { yield JSON.stringify(data); },
  }, response);
  return response.writeHead.mock.calls[0][0];
}

afterEach(() => { vi.unstubAllGlobals(); });

it("addresses the support team and reconstructs quote items from catalogue data", async () => {
  const request = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ id: "example" }) });
  vi.stubGlobal("fetch", request);
  const status = await post({ ...enquiry, to: ["other@example.com"], basket: [{ slug: "smart-socket", quantity: 3 }] });
  expect(status).toBe(200);
  const mail = JSON.parse(request.mock.calls[0][1].body);
  expect(mail.to).toEqual(["support@3ttechgroup.com"]);
  expect(mail.reply_to).toBe(enquiry.email);
  expect(mail.text).toContain("3 × Smart socket");
  expect(mail.text).toContain(enquiry.message);
});

it("rejects forged products, empty quotes and invalid requests", () => {
  expect(prepareEmail({ ...enquiry, consent: false })).toBeNull();
  expect(prepareEmail({ ...enquiry, email: "a@example.com\nb@example.com" })).toBeNull();
  expect(prepareEmail({ ...enquiry, basket: [] })).toBeNull();
  expect(prepareEmail({ ...enquiry, basket: [{ slug: "unknown", quantity: 1 }] })).toBeNull();
  expect(prepareEmail({ ...enquiry, basket: [{ slug: "smart-socket", quantity: -2 }] })).toBeNull();
});

it("does not report a failed delivery as accepted", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
  expect(await post(enquiry)).toBe(502);
});
