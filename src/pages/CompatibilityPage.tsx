import { useState } from "react";
import Container from "../components/Container";
import PageHero from "../components/PageHero";

export default function CompatibilityPage() {
  const [model, setModel] = useState("");
  const [revision, setRevision] = useState("");
  const [firmware, setFirmware] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        title="Hardware compatibility checker"
        description="Enter exact model, hardware revision and firmware details. This development fixture does not claim live compatibility."
        status="Development fixture"
      />
      <section>
        <Container className="py-section-y sm:py-section-y-lg">
          <form
            onSubmit={handleSubmit}
            className="grid gap-6 border border-line bg-white p-7 md:grid-cols-3"
          >
            {[
              ["Model", model, setModel],
              ["Hardware revision", revision, setRevision],
              ["Firmware", firmware, setFirmware],
            ].map(([label, value, setter]) => (
              <label key={label as string} className="block">
                <span className="text-sm font-semibold">{label as string}</span>
                <input
                  required
                  value={value as string}
                  onChange={(event) =>
                    (setter as (value: string) => void)(event.target.value)
                  }
                  className="mt-2 w-full border border-line bg-warm px-4 py-3"
                />
              </label>
            ))}
            <button
              type="submit"
              className="bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700 md:col-span-3 md:w-fit"
            >
              Check fixture compatibility
            </button>
          </form>

          {submitted ? (
            <div
              role="status"
              className="mt-8 border-l-2 border-brand-500 bg-white p-7"
            >
              <h2 className="text-2xl font-semibold">Fixture result: unknown</h2>
              <p className="mt-4 leading-7 text-muted">
                No live qualification record is available for this input.
                A survey or technical enquiry is required before any
                compatibility claim.
              </p>
            </div>
          ) : null}
        </Container>
      </section>
    </>
  );
}
