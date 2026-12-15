import { fixtureProducts } from "./site";

export const supportEmail = "support@3ttechgroup.com";

export type Enquiry = {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
  website: string;
  basket?: { slug: string; quantity: number }[];
};

// Build both email formats from the catalogue. Never accept a recipient or a price from a browser.
export function prepareEmail(input: Enquiry) {
  if (!input || input.consent !== true || input.website ||
      ![input.name, input.email, input.phone, input.company].every(field =>
        typeof field === "string" && field.length <= 150 && !/[\r\n]/.test(field)) ||
      !input.name.trim() || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(input.email) ||
      typeof input.message !== "string" || input.message.length > 2000 ||
      (!input.basket && !input.message.trim())) return null;

  const lines: string[] = [];
  if (input.basket !== undefined) {
    if (!Array.isArray(input.basket) || !input.basket.length || input.basket.length > fixtureProducts.length) return null;
    const seen = new Set<string>();
    for (const item of input.basket) {
      const product = fixtureProducts.find(product => product.slug === item?.slug);
      if (!product || seen.has(item.slug) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 999) return null;
      seen.add(item.slug);
      lines.push(`${item.quantity} × ${product.name}${item.slug === "universal-gateway" ? " (3T mobile app included)" : ""}`);
    }
  }
  const subject = lines.length ? "3T hardware quote request" : "3T website enquiry";
  const text = [
    lines.length ? "Please confirm pricing and availability for my basket.\n\n" + lines.join("\n") + "\n" : "",
    "Name: " + input.name.trim(),
    "Email: " + input.email,
    input.company.trim() && "Company: " + input.company.trim(),
    input.phone.trim() && "Phone: " + input.phone.trim(),
    input.message.trim() && "\n" + input.message.trim(),
  ].filter(Boolean).join("\n");
  return { subject, text, reply_to: input.email, to: [supportEmail] };
}
