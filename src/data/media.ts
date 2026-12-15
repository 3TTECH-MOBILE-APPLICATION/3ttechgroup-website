const photos = {
  "smart-thermostat": "A hand adjusting the heating controls on a wall thermostat",
  "smart-ac": "A white air conditioning unit mounted high on an interior wall",
  "electricity-monitor": "A resident checking her electricity use on a smart meter display",
  "alarm-system": "A motion sensor on a cabinet next to a lamp",
  "security-desk": "Security staff at a desk with several CCTV screens",
  "pasture-check": "A farmer looking across a field with a notebook in hand",
  "street-visit": "Two maintenance workers in high visibility jackets on a city street",
  "dispatch": "A warehouse worker checking a tablet beside stacked parcels",
  "trailer-yard": "A worker walking alongside a trailer at a loading bay",
  "meeting-room": "An empty meeting room with a laptop left on the table",
  "software-work": "A developer working on a laptop displaying code",
  "project-work": "A team sorting project notes on a planning board",
  "network-work": "A network engineer connecting a cable to a switch",
  "smart-home": "A modern house with illuminated rooms facing a garden at dusk",
  "smart-school": "A teacher and two pupils looking at a tablet together in a classroom",
  "school-door": "Children with backpacks walking through the school entrance",
  "smart-workplace": "A member of staff presenting an ID card to a time clock",
  "workplace-entry": "Employees arriving at an office entrance",
  "rfid-reader": "A staff card held near a wall mounted reader",
  "gps-collar": "Cattle grazing with blue GPS collars around their necks",
  "care-login": "A carer in teal uniform holding an RFID badge on a lanyard to the proposed cabinet reader",
  "smart-farm": "Cattle in a field wearing blue collars with GPS equipment",
  "smart-city": "Tower Bridge and the London skyline seen along the Thames",
  logistics: "A row of lorries parked beside a warehouse",
  "trailer-telematics": "The rear doors of a freight trailer at a depot",
  "care-homes": "A carer assisting an older man in an armchair",
  healthcare: "Two members of staff moving a trolley along a hospital corridor",
  industrial: "Yellow robotic arm on a factory floor",
  commercial: "Glass office block with lit windows at dusk",
  security: "Surveillance camera on the corner of a brick building",
  "smart-bulb": "A glowing smart bulb beside a phone and wireless sensors",
  "smart-socket": "A wireless socket adapter lit in blue and pink",
  "home-tablet": "Two people sharing a tablet on the sofa in a softly lit living room",
  "care-tablet": "A member of a care team reviewing a tablet",
  "factory-tablet": "An engineer checking a tablet on the factory floor",
  "smart-devices": "A camera, smart socket, bulb and sensors arranged together",
};

const cabinets = {
  "medical-cabinet": "Proposed white cabinet with two doors, three glazed panels, a screen and a card reader",
  "cabinet-room": "Three quarter view of the proposed cabinet in a staff area",
  "cabinet-panel": "Close view of the proposed touchscreen, badge reader and handles",
};

const large = {
  apartment: "Cutaway of a home with a lounge, kitchen, entrance and study",
  residence: "Care home cutaway with a lounge, staff desk and separate cabinet room",
  "gateway-front": "Four status lights and four Ethernet ports on the proposed gateway",
  "gateway-side": "Side view showing vents and the proposed network ports",
  "gateway-top": "Elevated view of the gateway cover and side vents",
};

export const descriptions = {
  ...large,
  ...cabinets,
  ...photos,
  technology: "Processor and etched connections on a circuit board",
  developers: "Four developers reviewing work together around a laptop",
  engineering: "Engineer inspecting a circuit board at a workbench",
  "universal-gateway": "Gateway concept with front network ports and status lights",
  "poe-camera": "Outdoor camera concept with adjustable mounting bracket",
  "environmental-sensor": "Vented room sensor concept with an indicator light",
  "asset-tracker": "Rugged tracker concept with mounting tabs",
  "door-sensor": "Magnetic door contact concept with a separate sensor and magnet",
};

export type Asset = keyof typeof descriptions;
export const gatewayModel = "/media/universal-gateway.glb";

export function imageSource(name: Asset) {
  const square = name === "cabinet-room" || name === "cabinet-panel";
  const file = name === "medical-cabinet" ? "cabinet-design"
    : name === "smart-school" ? "school-tablet"
    : name === "smart-farm" || name === "gps-collar" ? "collared-cattle" : name;
  const widths = name in cabinets ? [384, 756, 882] : name in photos ? [384, 756, 1200]
    : name in large || name === "universal-gateway" || name === "developers" ? [480, 960, 1536] : [384, 756];
  const path = (width: number) => `/media/${file}-${width}.webp`;
  const width = widths[widths.length - 1];
  return {
    src: path(width),
    srcSet: widths.map(w => `${path(w)} ${w}w`).join(", "),
    width, height: square ? width : name === "developers" ? 995 : width * 2 / 3, alt: descriptions[name],
  };
}
