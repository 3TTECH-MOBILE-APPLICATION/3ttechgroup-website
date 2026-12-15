import type { Asset } from "./media";

export type Solution = {
  slug: Asset;
  title: string;
  shortTitle: string;
  summary: string;
  story: string;
  workflow: { time: string; title: string; detail: string }[];
  hardware: string[];
  constraints: string[];
  status: "Residential pilot planned" | "By enquiry";
};

export const solutions: Solution[] = [
  {
    slug: "smart-home",
    title: "Smart Home",
    shortTitle: "Smart home",
    summary:
      "Plan heating with a smart thermostat, schedule smart air conditioning and see how much electricity your home uses alongside lighting and sockets.",
    story: "Coming home",
    workflow: [
      { time: "18:42", title: "Front door opened", detail: "The contact reports that the front door has opened." },
      { time: "20:15", title: "Living room dimmed", detail: "The evening schedule dims the lamp." },
      { time: "21:30", title: "Study light off", detail: "The socket reports that the desk light is off." },
    ],
    hardware: [
      "Smart thermostat and heating controls",
      "Electricity monitor and smart AC",
      "PoE or wireless cameras",
      "Door and environmental sensors",
      "Smart bulbs and smart sockets",
    ],
    constraints: [
      "Check compatibility with your heating, air conditioning and electricity meter before installation.",
      "Recording consent and retention policy are required.",
      "Battery and solar support depends on the local SDK.",
    ],
    status: "Residential pilot planned",
  },
  {
    slug: "smart-school",
    title: "Smart School",
    shortTitle: "Smart school",
    summary: "Teachers could review arrivals on a tablet and confirm attendance in class. Pupils could enter with an RFID card, an optional face check or help from staff.",
    story: "From the school gate to the register",
    workflow: [
      { time: "08:35", title: "Pupil arrives", detail: "A pupil uses an RFID card or, where approved, optional automatic facial recognition. Staff can also check them in." },
      { time: "08:36", title: "Doors open", detail: "The entrance doors slide open after approval. The gateway records the arrival for staff to review." },
      { time: "09:00", title: "Attendance confirmed", detail: "The teacher checks the class against arrivals and confirms attendance. A missing scan goes to staff for review." },
    ],
    hardware: [
      "RFID cards and attendance reader",
      "Automatic entrance doors with staff controls",
      "Optional facial recognition terminal subject to approval",
    ],
    constraints: [
      "Facial recognition stays off unless the school completes a privacy and safeguarding review and obtains the required permissions.",
      "Pupils can decline or use a card or staff check instead.",
      "Staff confirm attendance and handle any failed entry check.",
    ],
    status: "By enquiry",
  },
  {
    slug: "care-homes",
    title: "Care homes",
    shortTitle: "Care homes",
    summary: "A carer could sign in with an RFID badge and use the same staff ID to request cabinet access.",
    story: "One badge through the shift",
    workflow: [
      { time: "07:45", title: "Staff login", detail: "A carer taps the RFID staff ID on their lanyard to sign in. The gateway checks their role." },
      { time: "08:10", title: "Cabinet access", detail: "The carer taps the same card at the cabinet. A separate permission check controls access and the door sensor records closure." },
      { time: "19:55", title: "Shift handover", detail: "The next team checks the last cabinet events and follows up on gaps. Only authorised staff may review cabinet records." },
    ],
    hardware: [
      "Automated medical cabinet with an RFID staff badge reader",
      "Door contact for opening and closing events",
      "Room sensor for local environmental readings",
    ],
    constraints: [
      "The design does not dispense medicines or make medication decisions.",
      "Access records cannot confirm that medication was given.",
      "The proposal requires clinical review, privacy controls and a manual access plan.",
    ],
    status: "By enquiry",
  },
  {
    slug: "smart-farm",
    title: "Smart Farm",
    shortTitle: "Smart farm",
    summary: "Find a cow’s last reported location from its GPS collar and see when the reading reached the farm.",
    story: "Where is the missing cow?",
    workflow: [
      { time: "06:30", title: "North pasture", detail: "A GPS collar records the cow’s location and sends a timestamped reading to the farm gateway." },
      { time: "06:45", title: "Last known position", detail: "Coverage drops near the hedge. The app shows the last location and flags the delay." },
      { time: "07:10", title: "West paddock", detail: "A fresh collar update points to the west paddock. The farmer heads out to check the cow." },
    ],
    hardware: [
      "GPS tracking collars for cattle",
      "LoRaWAN gateways",
      "Soil and water sensors",
    ],
    constraints: [
      "Radio coverage and battery life require evidence.",
      "Animal welfare remains a separate operational responsibility.",
      "Offline buffering must distinguish stale data.",
    ],
    status: "By enquiry",
  },
  {
    slug: "smart-workplace",
    title: "Workplace attendance",
    shortTitle: "Smart workplace",
    summary: "Staff could use an RFID card to sign in, clock in and out, and check their own attendance record.",
    story: "From clock in to shift review",
    workflow: [
      { time: "08:54", title: "Staff sign in", detail: "A team member taps the RFID card on their lanyard. The reader checks their staff ID and signs them in." },
      { time: "08:55", title: "Clocked in", detail: "They confirm the start of the shift. The app shows their clock in time separately from door access." },
      { time: "17:05", title: "Clocked out", detail: "A second tap ends the shift. The employee checks the attendance record and can flag a missing entry for review." },
    ],
    hardware: ["Staff ID cards and lanyards", "RFID reader and time clock", "Local gateway and attendance app"],
    constraints: [
      "Staff need a way to review and correct attendance records.",
      "Agree who can see time records and how long they are kept.",
      "A door event alone does not establish working hours.",
    ],
    status: "By enquiry",
  },
  {
    slug: "smart-city",
    title: "Smart City",
    shortTitle: "Smart city",
    summary: "See how a council could spot a missing street sensor reading before publishing a daily report.",
    story: "A missing reading on the high street",
    workflow: [
      { time: "07:00", title: "Morning readings", detail: "Street sensors send air quality readings to a local gateway." },
      { time: "07:20", title: "Gap detected", detail: "One sensor stops reporting. The dashboard shows the time of its last update." },
      { time: "08:10", title: "Site visit", detail: "A technician visits the street. The council publishes the readings it can verify and marks the missing period in the report." },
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
    status: "By enquiry",
  },
  {
    slug: "logistics",
    title: "Smart Logistics",
    shortTitle: "Smart logistics",
    summary: "Follow a driver from the first RFID tap at the depot to the last reported delivery stop.",
    story: "Will the delivery arrive on time?",
    workflow: [
      { time: "06:45", title: "Driver sign in", detail: "A driver taps their RFID card to start the assigned route." },
      { time: "07:00", title: "Vehicle departs", detail: "Dispatch sees the last reported vehicle location and departure time." },
      { time: "09:30", title: "Arrival reviewed", detail: "The warehouse team checks the arrival on a tablet and releases the loading bay for the next vehicle." },
    ],
    hardware: [
      "GPS and vehicle telemetry",
      "Driver RFID",
      "CAN diagnostics",
    ],
    constraints: [
      "Driver privacy requires explicit policy.",
      "Connectivity gaps must remain visible.",
      "Initial diagnostics cannot send commands to the vehicle.",
    ],
    status: "By enquiry",
  },
  {
    slug: "trailer-telematics",
    title: "Vehicle and Trailer Telematics",
    shortTitle: "Trailer telematics",
    summary:
      "See how a dispatcher could follow a trailer between depots when coverage drops along the route.",
    story: "A trailer changes hands",
    workflow: [
      { time: "09:00", title: "Collection", detail: "A battery tracker reports that the trailer has left the yard." },
      { time: "10:15", title: "Coverage lost", detail: "The dispatcher sees the last confirmed location and how old it is." },
      { time: "11:10", title: "Signal restored", detail: "The next update places the trailer at the receiving depot. Staff confirm the handover." },
    ],
    hardware: [
      "Battery asset trackers",
      "Location and movement sensors",
      "Supported coupling and door events",
    ],
    constraints: [
      "Coverage and battery budget require evidence.",
      "Battery saving modes may delay reports.",
      "Tamper evidence is not a guarantee.",
    ],
    status: "By enquiry",
  },
  {
    slug: "healthcare",
    title: "Smart Healthcare",
    shortTitle: "Smart healthcare",
    summary: "See how a care team could spot an overdue room reading and arrange a manual check.",
    story: "A room sensor misses a reading",
    workflow: [
      { time: "08:00", title: "Routine check", detail: "A staff member reviews the latest room conditions on a tablet." },
      { time: "09:15", title: "Update overdue", detail: "The dashboard flags a delayed reading so the team can arrange a manual check." },
      { time: "09:30", title: "Follow up", detail: "Staff record what they found and refer the sensor to the facilities team." },
    ],
    hardware: [
      "Medication cabinet access and audit",
      "Environmental sensors",
      "Devices that can report a fall",
    ],
    constraints: [
      "Clinical governance is required.",
      "No autonomous medication decisions.",
      "Manual fallback and privacy controls are mandatory.",
    ],
    status: "By enquiry",
  },
  {
    slug: "industrial",
    title: "Industrial Automation",
    shortTitle: "Industrial",
    summary:
      "Monitor machine status, energy use and maintenance needs without controlling equipment.",
    story: "A production line stops reporting",
    workflow: [
      { time: "06:00", title: "Shift starts", detail: "An engineer checks the latest running hours from a production line." },
      { time: "06:40", title: "Signal interrupted", detail: "A missing update prompts a check of the connection before anyone assumes the line has stopped." },
      { time: "06:55", title: "Maintenance review", detail: "The engineer records a network fault. Machine controls remain independent." },
    ],
    hardware: [
      "RS485 and Modbus telemetry",
      "Machine status monitoring",
      "Energy and maintenance sensors",
    ],
    constraints: [
      "Initial access is limited to reading data.",
      "Safety systems remain independent.",
      "Qualified controls require separate approval.",
    ],
    status: "By enquiry",
  },
  {
    slug: "commercial",
    title: "Commercial Buildings",
    shortTitle: "Commercial",
    summary:
      "See how facilities staff could spot electricity use in an empty meeting room and follow up before closing time.",
    story: "The last meeting ends",
    workflow: [
      { time: "17:30", title: "Room vacated", detail: "A meeting room sensor reports a change in occupancy." },
      { time: "18:00", title: "Energy review", detail: "Facilities staff compare the room schedule with the last power reading." },
      { time: "18:15", title: "Follow up", detail: "A caretaker finds the presentation screen still on, switches it off and checks that power use has fallen." },
    ],
    hardware: [
      "Security across multiple sites",
      "Access control",
      "Energy and environmental monitoring",
    ],
    constraints: [
      "Tenant isolation and network segmentation apply.",
      "Installation survey is required.",
      "No blanket compatibility claims.",
    ],
    status: "By enquiry",
  },
  {
    slug: "security",
    title: "CCTV and alarm systems",
    shortTitle: "Security",
    summary: "Bring CCTV footage, alarm notifications and access records into one review for authorised staff.",
    story: "A late delivery after closing time",
    workflow: [
      { time: "20:00", title: "Site closed", detail: "The duty manager checks the alarm system status and sees that a delivery is due after closing time." },
      { time: "20:15", title: "Alarm notification", detail: "An alert arrives from the loading bay. The manager checks the CCTV clip against the delivery booking and the staff access record." },
      { time: "20:20", title: "Delivery confirmed", detail: "The receiving team confirms the delivery. The manager records the outcome for the morning shift." },
    ],
    hardware: [
      "CCTV cameras with local video storage",
      "Independent intruder alarm system with motion sensors",
      "Door contacts and RFID access readers",
    ],
    constraints: [
      "Agree who may review CCTV footage and how long recordings are kept.",
      "The alarm operates independently. The gateway does not provide emergency response.",
      "Check compatibility with the alarm panel, cameras and recorder.",
    ],
    status: "By enquiry",
  },
];

export type FixtureProduct = {
  slug: Asset;
  name: string;
  category: string;
  status: "Development fixture" | "Fixture tested";
  summary: string;
  specs: string[];
};

export const connectedDevices = [
  {
    slug: "smart-bulb", name: "Smart bulb", shortName: "Smart bulb", category: "Lighting",
    summary: "Set a softer light for the evening. The gateway could store a room schedule and adjust brightness locally.",
    connection: "Local wireless network, protocol pending",
    power: "Mains via the light fitting",
    detail: "Dimming range and fitting compatibility need testing",
    solution: "smart-home",
  },
  {
    slug: "smart-socket", name: "Smart socket", shortName: "Smart socket", category: "Power",
    summary: "Schedule a lamp to switch off at bedtime and check the last switch state reported to the gateway.",
    connection: "Local wireless network, protocol pending",
    power: "Mains via a wall socket",
    detail: "Plug type, load rating and switching behaviour need verification",
    solution: "smart-home",
  },
  {
    slug: "medical-cabinet", name: "Automated medical cabinet", shortName: "Medical cabinet", category: "Care",
    summary: "Care home staff could review cabinet access at handover. The proposed system would log door events without dispensing medicines or making medication decisions.",
    connection: "Local Ethernet link to the gateway, subject to testing",
    power: "Mains supply with backup requirements under review",
    detail: "Staff permissions, manual access and event records require clinical and privacy review",
    solution: "care-homes",
  },
] as const;

export const homeControls = [
  {
    slug: "smart-thermostat", name: "Smart thermostat", category: "Climate", solution: "smart-home",
    summary: "Set a heating schedule and compare the room temperature with your target in the app.",
    connection: "Compatible heating controller via a local link",
    power: "Battery or wired supply depending on model",
    detail: "Check the heating controller and zone support",
    label: "Heating", headline: "A warm room for the early shift",
    story: "On workdays the heating schedule starts before the morning alarm. On days off, the household moves the start time back and checks the room temperature from bed.",
    scene: "home-tablet",
  },
  {
    slug: "electricity-monitor", name: "Electricity monitor", category: "Power", solution: "smart-home",
    summary: "Compare household electricity use over time with readings from a compatible meter.",
    connection: "Read only link to a compatible meter",
    power: "Meter interface or mains adapter",
    detail: "Reading intervals and meter support need confirmation",
    label: "Electricity", headline: "What stayed on overnight?",
    story: "A resident notices higher electricity use after midnight. They check the study socket, find the desk lamp still on and set a bedtime schedule. The next morning they compare the two nights.",
    scene: "smart-socket",
  },
  {
    slug: "smart-ac", name: "Smart AC", category: "Climate", solution: "smart-home",
    summary: "Schedule air conditioning for the rooms you use and check the last cooling status reported by the unit.",
    connection: "Local WiFi via a compatible AC controller",
    power: "AC unit supply or separate adapter",
    detail: "Confirm the indoor unit model and supported controls",
    label: "Air conditioning", headline: "Cooling for the afternoon",
    story: "The study warms up in the afternoon sun. A resident schedules smart AC for working hours, checks the temperature on their phone and sets cooling to stop when the working day ends.",
    scene: "smart-home",
  },
] as const;

export const alarmSystem = {
  slug: "alarm-system", name: "Intruder alarm system", category: "Security", solution: "security",
  summary: "Review alerts from a compatible alarm panel alongside CCTV footage and door events. The alarm continues to operate independently.",
  connection: "Read only link to a compatible alarm panel",
  power: "Independent panel supply",
  detail: "Panel compatibility and access permissions need review",
  headline: "A clear record for the next shift",
  story: "A manager reviews a loading bay alert, checks the corresponding CCTV recording and adds a note about a late delivery for the morning team.",
  scene: "security-desk",
} as const;

export const fixtureProducts: FixtureProduct[] = [
  {
    slug: "universal-gateway",
    name: "Gateway",
    category: "Gateways",
    status: "Development fixture",
    summary:
      "A proposed local hub with the 3T mobile app included for WiFi and device monitoring.",
    specs: [
      "Model and revision pending approval",
      "Power and interface evidence pending",
      "Local registry and policy concept",
    ],
  },
  {
    slug: "poe-camera",
    name: "PoE CCTV camera",
    category: "Cameras",
    status: "Development fixture",
    summary:
      "Review CCTV footage from a wired entrance camera alongside alarm events and access records.",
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
      "A compact sensor concept for tracking indoor conditions over time.",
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
      "A tracker concept designed to conserve battery power while reporting trailer location and movement.",
    specs: [
      "Coverage for LTE Cat M1 and Narrowband IoT needs verification",
      "Battery budget pending evidence",
      "Handling of delayed events needs testing",
    ],
  },
  {
    slug: "door-sensor",
    name: "Door contact",
    category: "Sensors",
    status: "Development fixture",
    summary: "A magnetic contact could report when a door opens or closes on the local network.",
    specs: ["Wireless protocol pending", "Battery life to be tested", "Mounting position to be checked on site"],
  },
  {
    slug: "rfid-reader", name: "RFID card reader", category: "Access",
    status: "Development fixture",
    summary: "A tap of a staff card could sign someone in, start a shift or request access to a room. Each action has its own permission check.",
    specs: ["Staff cards and lanyards", "Local gateway connection subject to testing", "Clock records kept separate from door events"],
  },
  {
    slug: "gps-collar", name: "Livestock GPS collar", category: "Telematics",
    status: "Development fixture",
    summary: "A collar could send a cow’s position to the farm gateway and show the age of each location update.",
    specs: ["GPS position and time of last update", "Radio range and battery life require field testing", "Fit and welfare review before any trial"],
  },
  ...[...connectedDevices, ...homeControls, alarmSystem].map(device => ({
    ...device,
    status: "Development fixture" as const,
    specs: [device.connection, device.power, device.detail],
  })),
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
      { label: "Gateway", to: "/products/gateway" },
      { label: "Software", to: "/products/software" },
      { label: "Gateway mobile app", to: "/products/gateway#mobile-apps" },
      ...connectedDevices.map(device => ({
        label: device.shortName, to: `/shop/product/${device.slug}`,
      })),
      { label: "Technology", to: "/technology" },
      { label: "RFID card reader", to: "/shop/product/rfid-reader" },
      { label: "Livestock GPS collar", to: "/shop/product/gps-collar" },
      { label: "Compatibility", to: "/compatibility" },
    ],
  },
  {
    label: "Shop",
    to: "/shop",
    items: [
      { label: "Hardware marketplace", to: "/shop" },
      { label: "Build your system", to: "/configure" },
      { label: "Quote basket", to: "/basket" },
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
