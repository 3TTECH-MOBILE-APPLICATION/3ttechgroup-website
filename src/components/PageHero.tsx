import type { ReactNode } from "react";
import type { Asset } from "../data/media";
import Container from "./Container";
import Visual from "./Visual";

type PageHeroProps = {
  title: string;
  description: string;
  image?: Asset;
  children?: ReactNode;
};

export default function PageHero({
  title, description, children, image = "engineering",
}: PageHeroProps) {
  return (
    <section className="border-b border-line bg-white">
      <Container className="page-hero">
        <div className="enter">
          <h1>{title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{description}</p>
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </div>
        <Visual key={image} name={image} className="enter aspect-[3/2] w-full rounded-2xl object-cover" priority />
      </Container>
    </section>
  );
}
