import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import Icon from "../components/Icon";
import Visual from "../components/Visual";
import { useBasket } from "../context/BasketContext";
import { prepareEmail, supportEmail } from "../data/enquiry";

const fields = [
  ["name", "Name", "text", "name"],
  ["email", "Email", "email", "email"],
  ["company", "Company", "text", "organization"],
  ["phone", "Phone", "tel", "tel"],
];
const control = "mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 font-normal";

export default function ContactPage({ quote = false }: { quote?: boolean }) {
  const { items } = useBasket();
  const [direct, setDirect] = useState(false);
  const [status, setStatus] = useState<"ready" | "invalid" | "sending" | "sent" | "error">("ready");
  const [draft, setDraft] = useState<ReturnType<typeof prepareEmail>>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/contact", { signal: controller.signal })
      .then(response => response.ok && response.json())
      .then(data => setDirect(data?.enabled === true))
      .catch(() => setDirect(false));
    return () => controller.abort();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "").trim();
    const input = {
      name: value("name"), email: value("email"), company: value("company"), phone: value("phone"),
      message: value("message"), website: value("website"), consent: form.has("consent"),
      basket: quote ? items.map(({ slug, quantity }) => ({ slug, quantity })) : undefined,
    };
    const email = prepareEmail(input);
    if (!email) return setStatus("invalid");
    if (!direct) return setDraft(email);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input), signal: AbortSignal.timeout(15000),
      });
      if (response.ok && (await response.json()).accepted === true) {
        setStatus("sent");
        return;
      }
    } catch {
      // Keep the enquiry available for manual delivery.
    }
    setStatus("error");
    setDraft(email);
  }

  const mailto = draft && `mailto:${supportEmail}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.text.replace(/\n/g, "\r\n"))}`;

  return (
    <Container className="grid items-start gap-9 py-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20 lg:py-20">
      <div>
        <h1 className="story-title">{quote ? "Request a quote" : "Contact us"}</h1>
        <p className="mt-5 text-lg leading-8 text-muted">
          {quote ? "Your email will include these products and quantities. Add any site requirements so we can review your request." :
            "Talk to our team about your project, connected devices or a potential partnership."}
        </p>
        {quote ? (
          <>
            <ul className="my-5 divide-y divide-line border-y border-line">
              {items.map(item => (
                <li key={item.slug} className="flex items-center gap-4 py-3">
                  <Visual className="w-16 rounded-lg" name={item.slug} sizes="64px" />
                  <span className="flex-1 font-medium">{item.name}</span>
                  <span className="text-muted">Qty {item.quantity}</span>
                </li>
              ))}
            </ul>
            <Link className="story-link" to="/basket">Edit basket <Icon name="arrow" size={16} /></Link>
          </>
        ) : (
          <>
            <Visual name="developers" className="mt-7 hidden w-full rounded-2xl lg:block" sizes="480px" />
            <address className="mt-6 text-sm not-italic leading-6 text-muted">49 David Lloyd Way, Accrington, Lancashire, BB5 5FW, United Kingdom</address>
          </>
        )}
        <a href={`mailto:${supportEmail}`} className="mt-5 block w-fit font-semibold text-brand-700">{supportEmail}</a>
      </div>
      <div className="rounded-2xl border border-line bg-white p-5 sm:p-8 lg:p-10">
        {status === "sent" ? (
          <div role="status">
            <h2 className="text-2xl font-semibold">Thank you for getting in touch</h2>
            <p className="mt-4 text-muted">Your {quote ? "quote request" : "message"} has been submitted to our support team.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} onChange={() => {
            setDraft(null);
            setCopied(false);
            setStatus("ready");
          }}>
            <fieldset disabled={status === "sending"} className="grid min-w-0 gap-5">
              <legend className="mb-6 text-2xl font-semibold tracking-tight">Your details</legend>
              <div className="grid gap-5 sm:grid-cols-2">
                {fields.map(([name, label, type, autoComplete]) => {
                  const required = name === "name" || name === "email";
                  return (
                    <label key={name} className="min-w-0 font-medium">
                      {label}{!required && <span className="text-sm font-normal text-muted"> (optional)</span>}
                      <input className={control} name={name} required={required} type={type} autoComplete={autoComplete} maxLength={150} />
                    </label>
                  );
                })}
              </div>
              <input type="text" hidden name="website" tabIndex={-1} autoComplete="off" />
              <label className="font-medium">
                {quote ? "Project details (optional)" : "Message"}
                <textarea name="message" required={!quote} rows={4} maxLength={2000} className={control} />
              </label>
              <label className="flex gap-3 text-sm leading-6 text-muted">
                <input name="consent" required type="checkbox" className="mt-1 size-4 shrink-0 accent-brand-600" />
                I agree that 3T Tech Group can use these details to respond to my enquiry.
              </label>
              {status === "invalid" && <p role="alert">Check your name, email and message before continuing.</p>}
              {!draft && (
                <>
                  {!direct && <p className="text-sm leading-6 text-muted">Review your email here, then send it from your email app.</p>}
                  <button type="submit" className="action w-fit bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-60">
                    {status === "sending" ? "Sending…" : direct ? (quote ? "Send quote request" : "Send message") :
                      (quote ? "Prepare quote email" : "Prepare email")}
                    <Icon name="arrow" size={17} />
                  </button>
                </>
              )}
            </fieldset>
            {draft && mailto && (
              <div className="mt-5 border-t border-line pt-5" role="status">
                {status === "error" && <p role="alert" className="mb-4 font-medium">We could not confirm submission. You can send the email below instead.</p>}
                <h2 className="font-semibold">{draft.subject}</h2>
                <p className="my-2 text-sm">To {supportEmail}</p>
                <p id="email-body" className="whitespace-pre-wrap break-words rounded-lg bg-warm p-4 text-sm leading-6">{draft.text}</p>
                <p className="my-4 text-sm text-muted">Send this draft from your email app to complete your enquiry.</p>
                <div className="flex flex-wrap items-center gap-4">
                  <a className="action bg-brand-600 text-white" href={mailto}>Open email app <Icon name="diagonal" size={16} /></a>
                  {navigator.clipboard && <button type="button" className="story-link" onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(draft.text);
                      setCopied(true);
                    } catch {
                      const body = document.getElementById("email-body");
                      if (body) window.getSelection()?.selectAllChildren(body);
                    }
                  }}>{copied ? "Copied" : "Copy message"}</button>}
                </div>
              </div>
            )}
          </form>
        )}
      </div>
    </Container>
  );
}
