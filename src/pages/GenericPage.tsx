import Reveal from "../components/Reveal";
import Ecosystem from "../components/Ecosystem";
import { Link, useParams } from "react-router-dom";
import Container from "../components/Container";
import PageHero from "../components/PageHero";

type GenericContent = {
  title: string;
  description: string;
  sections: { title: string; description: string }[];
};

const content: Record<string, GenericContent> = {
  technology: {
    title: "Technology",
    description:
      "The edge, adapters, protocols and optional cloud boundaries of the proposed platform.",
    sections: [
      {
        title: "Independent concerns",
        description:
          "Network medium, power, IP addressing and application protocol remain separate.",
      },
      {
        title: "Local control",
        description:
          "Local ownership, commands and policy remain authoritative.",
      },
    ],
  },
  installers: {
    title: "Installer partners",
    description:
      "A proposed partner journey for survey, installation and support.",
    sections: [
      {
        title: "Survey",
        description:
          "Coverage, power, network and customer workflow assessment.",
      },
      {
        title: "Installation",
        description:
          "Qualified hardware and approved configuration only.",
      },
    ],
  },
  oem: {
    title: "OEM partners",
    description:
      "A proposed engagement route for original equipment and integration partners.",
    sections: [
      {
        title: "Integration",
        description:
          "Interface, protocol and evidence review before any claim.",
      },
      {
        title: "Qualification",
        description:
          "Separate hardware, software and production gates.",
      },
    ],
  },
  distributors: {
    title: "Distributor partners",
    description:
      "A proposed route for distributing approved 3T hardware.",
    sections: [
      {
        title: "Catalogue",
        description:
          "Qualified product, model and revision information only.",
      },
      {
        title: "Evidence",
        description:
          "Supplier documentation and release status remain separate.",
      },
    ],
  },
  resources: {
    title: "Resources",
    description:
      "Technical documentation, support and developer resources.",
    sections: [
      {
        title: "Support",
        description: "Manuals and troubleshooting guides for each model.",
      },
      {
        title: "Developers",
        description: "Approved API and integration documentation.",
      },
    ],
  },
  support: {
    title: "Support",
    description:
      "Support routes for approved products and proposed development work.",
    sections: [
      {
        title: "Product support",
        description:
          "Model, revision and firmware details are required before diagnosis.",
      },
      {
        title: "Technical review",
        description:
          "We review site surveys and test results for proposed configurations.",
      },
    ],
  },
  developers: {
    title: "Developers",
    description:
      "A proposed documentation boundary for approved interfaces.",
    sections: [
      {
        title: "OpenAPI",
        description:
          "Versioned contracts and generated clients are planned.",
      },
      {
        title: "Gateway contracts",
        description:
          "Existing gateway security and authority gates remain unchanged.",
      },
    ],
  },
  downloads: {
    title: "Downloads",
    description:
      "A proposed index for approved manuals, drawings and firmware notes.",
    sections: [
      {
        title: "Documentation",
        description:
          "No downloads are represented as approved in this frontend phase.",
      },
      {
        title: "Release evidence",
        description:
          "Version, model, revision and release status are required.",
      },
    ],
  },
  orders: {
    title: "Account orders",
    description:
      "A proposed account route for approved commercial orders.",
    sections: [
      {
        title: "Order history",
        description:
          "No live account or order data is connected in this frontend phase.",
      },
    ],
  },
  warranty: {
    title: "Warranty",
    description:
      "A proposed warranty and evidence route for approved products.",
    sections: [
      {
        title: "Warranty evidence",
        description:
          "Serial, model, revision and purchase evidence are required.",
      },
    ],
  },
};

type GenericPageProps = {
  routeKey?: string;
};

export default function GenericPage({ routeKey }: GenericPageProps) {
  const { page } = useParams();
  const item = content[routeKey ?? page ?? ""];

  if (!item) {
    return (
      <PageHero
        title="Page not found"
        description="This route is not included in the current frontend fixture."
      />
    );
  }

  return (
    <>
      <PageHero title={item.title} description={item.description}
        image={["technology", "developers", "downloads", "oem"].includes(routeKey ?? page ?? "") ? "technology" : "engineering"}
      />
      {routeKey === "technology" && <Ecosystem />}
      <section>
        <Container className="py-section-y sm:py-section-y-lg">
          <Reveal stagger className="grid gap-4 md:grid-cols-2">
            {item.sections.map((section) => (
              <article key={section.title} className="border border-line bg-white p-7">
                <h2 className="text-2xl font-semibold">{section.title}</h2>
                <p className="mt-4 leading-7 text-muted">
                  {section.description}
                </p>
              </article>
            ))}
          </Reveal>
          <Link
            to="/contact"
            className="mt-10 inline-block font-semibold text-brand-700"
          >
            Discuss with 3TTechGroup →
          </Link>
        </Container>
      </section>
    </>
  );
}
