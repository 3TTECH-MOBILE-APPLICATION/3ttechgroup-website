import { useState, type FormEvent } from "react";
import Container from "../components/Container";
import PageHero from "../components/PageHero";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        title="Contact 3TTechGroup"
        description="Discuss a proposed connected-infrastructure workflow, partner route or existing engineering service."
      />
      <section>
        <Container className="grid gap-12 py-section-y sm:py-section-y-lg lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold">Contact details</h2>
            <p className="mt-5 leading-7 text-muted">
              Email:{" "}
              <a
                href="mailto:support@3ttechgroup.com"
                className="font-semibold text-brand-700"
              >
                support@3ttechgroup.com
              </a>
            </p>
            <p className="mt-4 leading-7 text-muted">
              49 David Lloyd Way, BB5 5FW, Accrington, Lancashire, United Kingdom
            </p>
          </div>
          <form onSubmit={handleSubmit} className="grid gap-5">
            {["Name", "Company", "Email", "Phone"].map((label) => (
              <label key={label} className="block">
                <span className="text-sm font-semibold">{label}</span>
                <input
                  required={label === "Name" || label === "Email"}
                  type={label === "Email" ? "email" : "text"}
                  className="mt-2 w-full border border-line bg-white px-4 py-3"
                />
              </label>
            ))}
            <label className="block">
              <span className="text-sm font-semibold">Message</span>
              <textarea
                required
                rows={5}
                className="mt-2 w-full border border-line bg-white px-4 py-3"
              />
            </label>
            <label className="flex gap-3 text-sm leading-6 text-muted">
              <input required type="checkbox" className="mt-1" />
              I consent to 3TTechGroup using this information to respond to my enquiry.
            </label>
            <button
              type="submit"
              className="w-fit bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700"
            >
              Submit development enquiry
            </button>
            {submitted ? (
              <p role="status" className="text-sm font-semibold text-muted">
                Development form only. No message has been sent.
              </p>
            ) : null}
          </form>
        </Container>
      </section>
    </>
  );
}
