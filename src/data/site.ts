export type Solution = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  workflow: string[];
  hardware: string[];
  constraints: string[];
  status: "Residential pilot planned" | "Enquiry-led";
};

export const solutions: Solution[] = [
  {
    slug: "smart-home",
    title: "Smart Home",
    shortTitle: "Smart home",
    summary:
      "A local-first residential workflow for cameras, sensors and alarms.",
    workflow: [
      "Survey coverage, power and intended residential use.",
      "Review exact device model, revision and firmware evidence.",
      "Onboard with verified identities and scoped policy.",
      "Monitor local events with clear stale and unavailable states.",
    ],
    hardware: [
      "PoE or Wi-Fi cameras",
      "Door and environmental sensors",
      "Sockets and independent alarm hardware",
    ],
    constraints: [
      "Coverage and power assumptions require evidence.",
      "Recording consent and retention policy are required.",
      "Battery and solar support depends on the local SDK.",
    ],
    status: "Residential pilot planned",
  },
  {
    slug: "smart-school",
    title: "Smart School",
    shortTitle: "Smart school",
    summary:
      "Access, attendance and environmental monitoring with safeguarding constraints.",
    workflow: [
      "Define safeguarding and access boundaries.",
      "Review RFID, camera and environmental requirements.",
      "Configure staff access and audit policy.",
      "Operate with manual fallback and explicit review.",
    ],
    hardware: [
      "RFID attendance and access hardware",
      "PoE cameras",
      "Environmental sensors",
    ],
    constraints: [
      "No biometric dependency.",
      "No automatic emergency assurance.",
      "Safeguarding and access policies require approval.",
    ],
    status: "Enquiry-led",
  },
  {
    slug: "smart-farm",
    title: "Smart Farm",
    shortTitle: "Smart farm",
    summary:
      "Long-range monitoring for livestock, soil, water and remote sites.",
    workflow: [
      "Survey radio coverage and remote-site power.",
      "Map livestock, soil and water monitoring requirements.",
      "Configure offline buffering and recovery.",
      "Review battery life and animal-welfare constraints.",
    ],
    hardware: [
      "Livestock GPS collars",
      "LoRaWAN gateways",
      "Soil and water sensors",
    ],
    constraints: [
      "Radio coverage and battery life require evidence.",
      "Animal welfare remains a separate operational responsibility.",
      "Offline buffering must distinguish stale data.",
    ],
    status: "Enquiry-led",
  },
  {
    slug: "smart-city",
    title: "Smart City",
    shortTitle: "Smart city",
    summary:
      "Environmental and infrastructure telemetry for approved public sites.",
    workflow: [
      "Confirm public procurement and site permissions.",
      "Survey radio, power and environmental requirements.",
      "Define privacy and data-retention boundaries.",
      "Operate read-only telemetry before any control approval.",
    ],
    hardware: [
      "Environmental sensors",
      "Street infrastructure telemetry",
      "Site gateways",
    ],
    constraints: [
      "Public procurement and site permissions apply.",
      "Privacy and radio permissions require review.",
      "No unapproved critical actuation.",
    ],
    status: "Enquiry-led",
  },
  {
    slug: "logistics",
    title: "Smart Logistics",
    shortTitle: "Smart logistics",
    summary:
      "GPS, RFID and CAN telemetry for fleet and dispatch workflows.",
    workflow: [
      "Map vehicles, drivers and dispatch requirements.",
      "Review privacy and connectivity-gap handling.",
      "Use read-only diagnostics initially.",
      "Define geofence and event review policy.",
    ],
    hardware: [
      "GPS and vehicle telemetry",
      "Driver RFID",
      "CAN diagnostics",
    ],
    constraints: [
      "Driver privacy requires explicit policy.",
      "Connectivity gaps must remain visible.",
      "Read-only diagnostics are the initial boundary.",
    ],
    status: "Enquiry-led",
  },
  {
    slug: "trailer-telematics",
    title: "Vehicle and Trailer Telematics",
    shortTitle: "Trailer telematics",
    summary:
      "Low-power asset location and movement reporting for trailers.",
    workflow: [
      "Survey LTE-M or NB-IoT coverage.",
      "Review battery budget and reporting interval.",
      "Configure location, movement and supported door events.",
      "Expose delayed events and evidence limitations.",
    ],
    hardware: [
      "Battery asset trackers",
      "Location and movement sensors",
      "Supported coupling and door events",
    ],
    constraints: [
      "Coverage and battery budget require evidence.",
      "Delayed events are expected in low-power operation.",
      "Tamper evidence is not a guarantee.",
    ],
    status: "Enquiry-led",
  },
  {
    slug: "healthcare",
    title: "Smart Healthcare",
    shortTitle: "Smart healthcare",
    summary:
      "Audit, environmental and alert workflows with clinical governance.",
    workflow: [
      "Define clinical governance and manual fallback.",
      "Map medication cabinet and environmental requirements.",
      "Review privacy and audit boundaries.",
      "Operate with no autonomous medication decisions.",
    ],
    hardware: [
      "Medication cabinet access and audit",
      "Environmental sensors",
      "Supported fall-alert hardware",
    ],
    constraints: [
      "Clinical governance is required.",
      "No autonomous medication decisions.",
      "Manual fallback and privacy controls are mandatory.",
    ],
    status: "Enquiry-led",
  },
  {
    slug: "industrial",
    title: "Industrial Automation",
    shortTitle: "Industrial",
    summary:
      "Read-only machine, energy and maintenance telemetry.",
    workflow: [
      "Map RS485 and Modbus interfaces.",
      "Define read-only telemetry boundaries.",
      "Separate safety systems from the website platform.",
      "Approve qualified controls only after evidence.",
    ],
    hardware: [
      "RS485 and Modbus telemetry",
      "Machine status monitoring",
      "Energy and maintenance sensors",
    ],
    constraints: [
      "Read-only operation initially.",
      "Safety systems remain independent.",
      "Qualified controls require separate approval.",
    ],
    status: "Enquiry-led",
  },
  {
    slug: "commercial",
    title: "Commercial Buildings",
    shortTitle: "Commercial",
    summary:
      "Multi-site security, access, energy and environmental monitoring.",
    workflow: [
      "Survey tenant and network boundaries.",
      "Map security, access and environmental requirements.",
      "Define installation and support ownership.",
      "Operate with tenant-aware permissions.",
    ],
    hardware: [
      "Multi-site security",
      "Access control",
      "Energy and environmental monitoring",
    ],
    constraints: [
      "Tenant isolation and network segmentation apply.",
      "Installation survey is required.",
      "No blanket compatibility claims.",
    ],
    status: "Enquiry-led",
  },
  {
    slug: "security",
    title: "Security and Surveillance",
    shortTitle: "Security",
    summary:
      "Security workflows with explicit recording and access policy.",
    workflow: [
      "Define camera coverage and recording consent.",
      "Review storage, retention and access policy.",
      "Configure local event and alert boundaries.",
      "Operate with clear unavailable and stale states.",
    ],
    hardware: [
      "PoE cameras",
      "Independent alarm hardware",
      "Access and environmental sensors",
    ],
    constraints: [
      "Recording consent and retention require policy.",
      "No emergency assurance claims.",
      "Camera and storage compatibility require evidence.",
    ],
    status: "Enquiry-led",
  },
];

export type FixtureProduct = {
  slug: string;
  name: string;
  category: string;
  status: "Development fixture" | "Fixture-tested";
  summary: string;
  specs: string[];
};

export const fixtureProducts: FixtureProduct[] = [
  {
    slug: "universal-gateway",
    name: "Universal Gateway",
    category: "Gateways",
    status: "Development fixture",
    summary:
      "A labelled development concept for a modular local-first edge platform.",
    specs: [
      "Model and revision pending approval",
      "Power and interface evidence pending",
      "Local registry and policy concept",
    ],
  },
  {
    slug: "poe-camera",
    name: "PoE Camera",
    category: "Cameras",
    status: "Development fixture",
    summary:
      "A fixture listing for a PoE camera compatibility and specification review.",
    specs: [
      "Exact model and revision pending",
      "PoE class pending evidence",
      "Storage and retention policy pending",
    ],
  },
  {
    slug: "environmental-sensor",
    name: "Environmental Sensor",
    category: "Sensors",
    status: "Development fixture",
    summary:
      "A fixture listing for environmental telemetry and survey workflows.",
    specs: [
      "Protocol pending evidence",
      "Power and radio medium pending",
      "Environmental range pending",
    ],
  },
  {
    slug: "asset-tracker",
    name: "Asset Tracker",
    category: "Telematics",
    status: "Development fixture",
    summary:
      "A fixture listing for low-power location and movement reporting.",
    specs: [
      "LTE-M/NB-IoT coverage pending",
      "Battery budget pending evidence",
      "Delayed-event behaviour pending",
    ],
  },
];

export const navigation = [
  {
    label: "Solutions",
    to: "/solutions",
    items: solutions.map((solution) => ({
      label: solution.shortTitle,
      to: `/solutions/${solution.slug}`,
    })),
  },
  {
    label: "Products",
    to: "/products/gateway",
    items: [
      { label: "Universal Gateway", to: "/products/gateway" },
      { label: "Software", to: "/products/software" },
      { label: "Technology", to: "/technology" },
      { label: "Compatibility", to: "/compatibility" },
    ],
  },
  {
    label: "Shop",
    to: "/shop",
    items: [
      { label: "Hardware marketplace", to: "/shop" },
      { label: "Build your system", to: "/configure" },
      { label: "Basket", to: "/basket" },
    ],
  },
  {
    label: "Partners",
    to: "/partners/installers",
    items: [
      { label: "Installers", to: "/partners/installers" },
      { label: "OEM", to: "/partners/oem" },
      { label: "Distributors", to: "/partners/distributors" },
    ],
  },
  {
    label: "Resources",
    to: "/resources",
    items: [
      { label: "Support", to: "/support" },
      { label: "Developers", to: "/developers" },
      { label: "Downloads", to: "/downloads" },
    ],
  },
];
