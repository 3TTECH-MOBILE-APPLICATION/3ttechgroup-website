import type { ReactNode } from "react";
import Container from "./Container";
import StatusBadge from "./StatusBadge";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  status?: string;
  children?: ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  status,
  children,
}: PageHeroProps) {
  return (
    <section className="border-b border-line bg-white">
      <Container className="py-16 sm:py-24">
        <div className="max-w-4xl">
          {status ? <StatusBadge label={status} /> : null}
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-brand-600">
            {eyebrow}
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-6xl">
            {title}
          </h1>
          <p className="mt-7 max-w-3xl text-xl leading-8 text-muted">
            {description}
          </p>
          {children ? <div className="mt-9">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
