import { Link, useParams } from "react-router-dom";
import Container from "../components/Container";
import PageHero from "../components/PageHero";

type GenericContent = {
  title: string;
  description: string;
  sections: { title: string; description: string }[];
  image?: string;
};

const content: Record<string, GenericContent> = {
  software: {
    title: "Software",
    description:
      "Proposed software capabilities for local management and optional cloud services.",
    sections: [
      {
        title: "Local management",
        description:
          "Local registry, identity, policy and device command boundaries.",
      },
      {
        title: "Optional cloud",
        description:
          "Approved remote management and telemetry without weakening local authority.",
      },
    ],
  },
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
        title: "Local-first boundary",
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
      "A proposed route for approved first-party hardware distribution.",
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
        description: "Model-specific manuals and troubleshooting routes.",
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
          "Survey and evidence-led support for proposed configurations.",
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
  about: {
    title: "About 3TTechGroup",
    description:
      "Engineering capability for connected infrastructure, software and network projects.",
    image: "/aboutImg.jpg",
    sections: [
      {
        title: "Engineering",
        description:
          "Software, product management and network engineering capability.",
      },
      {
        title: "Connected infrastructure",
        description:
          "A proposed universal gateway platform across multiple industries.",
      },
    ],
  },
  companies: {
    title: "Companies",
    description:
      "The existing 3TTechGroup company and consultancy journey remains accessible.",
    sections: [
      {
        title: "Company information",
        description:
          "Corporate details and existing service information.",
      },
      {
        title: "Consultancy",
        description:
          "Project, product and network engineering support.",
      },
    ],
  },
  services: {
    title: "Services",
    description:
      "Existing engineering services alongside the proposed infrastructure platform.",
    sections: [
      {
        title: "Software engineering",
        description:
          "Custom applications, cloud and mobile delivery.",
      },
      {
        title: "Network engineering",
        description:
          "Secure, reliable and optimised infrastructure.",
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
      <PageHero title={item.title} description={item.description} />
      {item.image ? (
        <section className="border-b border-line bg-white">
          <Container className="py-section-y sm:py-section-y-lg">
            <img
              src={item.image}
              alt="3TTechGroup existing company imagery"
              className="h-auto w-full border border-line"
            />
          </Container>
        </section>
      ) : null}
      <section>
        <Container className="py-section-y sm:py-section-y-lg">
          <div className="grid gap-4 md:grid-cols-2">
            {item.sections.map((section) => (
              <article key={section.title} className="border border-line bg-white p-7">
                <h2 className="text-2xl font-semibold">{section.title}</h2>
                <p className="mt-4 leading-7 text-muted">
                  {section.description}
                </p>
              </article>
            ))}
          </div>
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
