# Visual assets

The 3T mark and favicon are existing project assets. Inter is self-hosted from Fontsource under the SIL Open Font License 1.1. Three.js is MIT licensed. Their licence files are in the respective npm packages.

The Company page uses the original website photograph from `public/aboutImg.jpg`, also referenced by the About section in revision `3e08687`. The three `developers` WebP files preserve the original framing at widths of 480, 960 and 1536 pixels. The repository does not record a separate photo licence. The company profile and service descriptions draw on the [original website](https://www.3ttechgroup.com/).

## Reference photography

Unless identified below, the industry cards and solution heroes use photographs under the [Pexels licence](https://www.pexels.com/license/). They show representative settings. No deployment or endorsement is implied.

* [smart-home](https://www.pexels.com/photo/exterior-of-a-modern-villa-13752348/)
* [Smart school classroom and tablet](https://www.pexels.com/photo/a-female-professor-teaching-her-students-5306431/) by Antoni Shkraba. The shared `school-tablet` files show a classroom activity and do not depict an installation.
* [Original farm photo, now replaced](https://www.pexels.com/photo/a-herd-of-cows-grazing-in-a-field-near-a-mountain-27937720/)
* [smart-city](https://www.pexels.com/photo/bridge-over-river-11001427/)
* [logistics](https://www.pexels.com/photo/trucks-near-warehouse-16663684/)
* [trailer-telematics](https://www.pexels.com/photo/white-freight-truck-close-up-photography-2449454/)
* [healthcare](https://www.pexels.com/photo/medical-professionals-walking-on-a-hallway-9574507/)
* [industrial](https://www.pexels.com/photo/industrial-robot-arm-in-a-manufacturing-facility-34207359/)
* [commercial](https://www.pexels.com/photo/a-modern-building-at-dusk-15441743/)
* [security](https://www.pexels.com/photo/surveillance-camera-mounted-in-the-wall-5213883/)
* [care-homes](https://www.pexels.com/photo/woman-assisting-elderly-man-7551667/)

Jakub Żerdzicki photographed the [smart bulb](https://unsplash.com/photos/a-cell-phone-sitting-on-top-of-a-table-next-to-a-light-bulb-M0eEuGV5t9M), [smart socket](https://unsplash.com/photos/a-close-up-of-a-blue-and-pink-object-on-a-table-SqCzwbJQWZI) and [device collection](https://unsplash.com/photos/a-group-of-electronic-devices-sitting-on-top-of-a-table-250Ma9N4rdM). These are used under the [Unsplash licence](https://unsplash.com/license/).

The new editorial photographs use the same Pexels licence as the industry collection. They depict people using technology in representative settings.

* [Shared tablet at home](https://www.pexels.com/photo/couple-sitting-on-brown-sofa-while-using-digital-tablet-8036653/)
* [Staff member with a tablet](https://www.pexels.com/photo/focused-woman-with-documents-in-hospital-6098051/)
* [Factory engineer](https://www.pexels.com/photo/engineer-in-industrial-factory-using-tablet-32845694/)

The former [Pyxis SupplyStation photograph](https://commons.wikimedia.org/wiki/File:Pyxis_SupplyStation_automated_dispensing_cabinet_at_Campbell_County_Memorial_Hospital_in_Gillette,_Wyoming.jpg) is by Mr. Satterly under [WTFPL version 2](http://www.wtfpl.net/txt/copying/). Its files have been retained as source material. It is no longer shown on the site.

Photographs were cropped to 3:2 and encoded locally at 384, 756 and 1200 pixels wide. No original supplier artwork is included.

The remaining WebP scenes and hardware concepts in `public/media` were generated for this preview with OpenAI’s built-in image generator, then sliced from the sheets where applicable and encoded locally. Usage is subject to the OpenAI terms for the generating account. These illustrations do not depict verified deployments or manufactured products.

The gateway GLB is original geometry modelled for this project in Three.js, with shared materials and indexed meshes. The SVG traces, image mask and interface icons are original. No external model or texture licences are required. The viewer uses Three.js directly for a single on-demand scene. React Three Fiber would add another runtime for the same model and controls.

## Service stories and app preview

* [CSIRO ScienceImage 10833](https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_10833_Cattle_wearing_virtual_fencing_collars.jpg), by CSIRO, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The photo of cattle wearing GPS collars was cropped, resized and converted to WebP. Attribution is on the [licences page](../public/licences.html) linked from the footer. The collars are reference equipment.
* The [workplace clock](https://www.pexels.com/photo/close-up-of-man-holding-access-card-over-reader-13657375/), [card reader](https://www.pexels.com/photo/man-hand-holding-access-card-over-reader-13657444/), [staff arriving](https://www.pexels.com/photo/businessman-entering-corporate-office-building-31714939/) and [pupils entering school](https://www.pexels.com/photo/back-view-shot-of-students-going-inside-the-school-8500421/) use the [Pexels licence](https://www.pexels.com/license/).
* The carer using an ID lanyard is an original illustration of a fictional person made with OpenAI’s built in image generator. The former school terminal illustration has been retired in favour of classroom photography.
* Placeholder logo icons are [Apple](https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/apple.svg) and [Google Play](https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/googleplay.svg) from Simple Icons version 13. Brand rights remain with the owners. Replace these disabled previews with the official linked store badges when published.

## Product stories

The cabinet gallery and two architectural cutaways are original concept illustrations generated with OpenAI’s built in image generator. The owner supplied the design reference for the cabinet. The original screenshot is not served. The cutaways illustrate proposed placements rather than specific installations. Artwork usage is subject to the account terms. The three alternate gateway views are static renders of the local GLB using Three.js with an orthographic camera. The dashboard uses fictional events local to the component.

## Replacement

Replace the matching `{slug}-{width}.webp` files at 3:2, except the square cabinet gallery images and the original group photo. The medical cabinet card uses `cabinet-design`. If changing the apartment or residence artwork, adjust the percentage coordinates in `Cutaway.tsx`. See the widths in `src/data/media.ts` for each asset. Update descriptions and source paths in `src/data/media.ts`. The gateway silhouette is in `gateway-mask.svg`. Replace it along with any differently shaped render. Update the GLB and feature anchors together if the geometry changes. Keep product qualification and availability clear in the accompanying copy.

<details>
<summary>Original generation prompts including the industry illustrations replaced by photos</summary>

**gateway**

Landscape 3:2 photoreal art-directed Octane industrial design hero render for a premium engineering studio. A single gorgeous dark graphite universal network gateway floating just above a very pale cool grey studio floor, elevated three-quarter view from the front right, seeing top, front face slanting down towards the right, and right side. Center the product and make it very large, 76% of the frame width. The design is a low wide rounded rectangular slab about 22 by 15 by 4 cm, tight radiused corners, matte bead-blasted dark charcoal aluminium top cover with a simple small light silver '3T' insignia centred on top, crisp chamfered polished edges. Underneath top a thin uninterrupted inset violet light seam around body, then dark lower body, neatly machined closely spaced vertical cooling slots along the right side. The front face has four tiny violet white status LEDs on the left and a beautifully detailed row of four shielded RJ45 ethernet sockets towards right. No aerials, no cables. Strong dimensionality, beautifully crisp highlights, subtle long blurred contact shadow beneath. On the floor, a restrained sparse pattern of very fine straight light silver circuit traces in isometric perspective radiating from under the product with elegant 45 degree bends, a few violet traces with pinprick violet light nodes leading out to edges of frame, understated. Background almost white light mist grey with a faint lilac tint towards right, borderless image, no horizon. High-end hyperreal materials, calm, minimalist technical editorial. No labels, no lettering except 3T, no overlay, no extra objects.

**industries**

A single landscape 3:2 photography contact sheet, an EXACT 2 by 2 grid of FOUR equally sized stunning wide landscape architectural photographs, no gaps, zero borders or gutters between photos, no text or logos. A coordinated collection for a premium UK engineering website, rich cinematic blues and greens, warm sunlight and authentic texture. Top left quadrant: a beautiful contemporary architectural house with cantilevered flat roofs and timber and charcoal panelling, huge glass windows warmly illuminated, landscaped garden, framed by trees, at blue hour. Top right: contemporary British school campus building in brick and glass, shot across a courtyard at sunny daytime, a few distant schoolchildren with backpacks walking in. Bottom left: a green rolling English farm with black and white dairy cows prominent in foreground and barn beyond, soft golden sun over patchwork fields and hills. Bottom right: striking view across the river of the illuminated modern London skyline with glass skyscrapers and Tower Bridge at blue hour. Each photo edge to edge, full bleed, no separations, four distinct photos. Extraordinary editorial quality.

**work**

A single landscape 3:2 contact sheet consisting of FOUR different beautiful high-end editorial photographs in an exact TWO BY TWO equally sized grid with no gutters no gaps or lines. Landscape photographs touch at the middle. Top left photo: white articulated freight lorries lined up at warehouse loading bays of a large logistics depot in warm sunlight, drone photograph. Top right photo: close view of rear doors and wheels of a semi trailer lorry travelling down a motorway through hills at sunset, dynamic tracking shot. Bottom left photo: modern bright white hospital corridor with nurses in blue scrubs walking away in the distance and medical cabinets. Bottom right photo: precision manufacturing factory with prominent orange industrial robot arms on the production line, detailed factory interior. Coordinated sophisticated colour grading of slate blues, whites and warm highlights. No text or logos at all. Full bleed.

**tech**

A single landscape 3:2 contact sheet consisting of FOUR different beautiful premium editorial photographs in an exact TWO BY TWO equally sized grid with no gutters no gaps or lines. Landscape photographs touch at the middle. Top left photo: a sleek glass office building facade and lobby in golden hour light through trees, architecture photograph. Top right: a close-up of a modern white surveillance camera mounted to the exterior wall of a contemporary building with glass and trees in the bokeh background. Bottom left: macro closeup of a dark electronic circuit board with a microprocessor in the middle, violet rim light catching fine etched copper traces, shallow focus. Bottom right: an engineer working at a desk in an electronics design lab with laptop and prototype circuit boards, focus on hands. Coordinated sophisticated cinematic colour grading of slate blues, whites and warm highlights. No text or logos at all. Full bleed.

**devices**

A landscape 3:2 contact sheet for an industrial design catalogue, a TWO by TWO grid of FOUR product renders, exactly equally sized, no dividers or borders. Each product isolated and centered fully within its respective quadrant with generous margins. Same very light cool gray matte seamless background and soft shadows. High detail three quarter view. TOP LEFT: small white cylindrical outdoor PoE bullet camera, black glass circular front, detailed lens with violet reflection, swivel arm and mounting plate attached. TOP RIGHT: a compact square white wireless environmental sensor with rounded corners, tiny violet LED and vents on the sides. BOTTOM LEFT: a rugged dark graphite rectangular GPS asset tracker, four screw heads, small violet indicator, black mounting ears. BOTTOM RIGHT: a white door contact sensor and its smaller magnet next to it. Beautiful realistic studio product photography, minimal design, no branding, absolutely no text or labels. Exactly 4 separate compositions.
</details>

## Service photography

These [Pexels licence](https://www.pexels.com/license/) photographs illustrate settings and equipment. They do not show 3T installations. The alarm photograph illustrates a motion sensor, one part of the system. Each photograph has local WebP versions at 384, 756 and 1200 pixels.

* [smart-thermostat](https://www.pexels.com/photo/modern-home-thermostat-adjusted-by-hand-36077581/)
* [smart-ac](https://www.pexels.com/photo/wall-mounted-air-conditioner-in-modern-interior-38788452/)
* [electricity-monitor](https://www.pexels.com/photo/elderly-woman-looking-at-smart-meter-on-desk-15377748/)
* [alarm-system](https://www.pexels.com/photo/smart-home-motion-sensor-17547230/)
* [security-desk](https://www.pexels.com/photo/security-officer-in-dark-control-room-with-monitors-30692441/)
* [pasture-check](https://www.pexels.com/photo/a-man-standing-with-a-notepad-in-a-field-4975400/)
* [street-visit](https://www.pexels.com/photo/workers-at-work-on-street-9258891/)
* [dispatch](https://www.pexels.com/photo/man-in-white-polo-shirt-using-a-tablet-computer-5025643/)
* [trailer-yard](https://www.pexels.com/photo/driver-and-truck-11114134/)
* [meeting-room](https://www.pexels.com/photo/empty-modern-conference-room-6044845/)
* [software-work](https://www.pexels.com/photo/crop-faceless-developer-working-on-software-code-on-laptop-5926382/)
* [project-work](https://www.pexels.com/photo/women-posting-notes-on-brown-board-7393948/)
* [network-work](https://www.pexels.com/photo/engineer-fixing-core-swith-in-data-center-room-19226353/)
