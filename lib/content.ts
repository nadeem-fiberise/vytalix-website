export const company = {
  name: "Vytalix Medical",
  legal: "D&D Healthcare",
  alsoKnown: "AgVa Healthcare",
  tagline: "Precision medical devices for critical care",
  phoneDisplay: "+91 73304 05060",
  phoneTel: "+917330405060",
  email: "info@vytalix.in",
  supportEmail: "support@vytalix.in",
  address: ["A-153, Sector 136", "Noida, Uttar Pradesh 201304", "India"],
  gst: "09ABLFA3988M1ZL",
  licence: "MFG/MD/2024/000178",
  founded: "2018",
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  headline: string;
  summary: string;
  status?: string;
  highlights: string[];
  features: { title: string; body: string }[];
  specs: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    slug: "avac-pro",
    name: "AGVAC PRO",
    category: "ICU ventilator",
    headline: "A turbine ICU ventilator for adult, paediatric, and neonatal care",
    summary:
      "AGVAC PRO, also known as AgVa Pro, is Vytalix Medical’s flagship intensive-care ventilator. It is built around a lightweight turbine, a multi-touch display in 24-inch and 15-inch variants, and ventilation modes that cover invasive, non-invasive, and high-flow therapy.",
    highlights: [
      "24-inch and 15-inch multi-touch displays",
      "Adult, paediatric, and neonatal",
      "Lifetime turbine guarantee",
      "Closed-loop FiO2 support",
    ],
    features: [
      {
        title: "A display built for the ICU",
        body: "AGVAC PRO is offered with a 24-inch or a 15-inch multi-touch screen. Both keep waveforms, loops, and settings on one surface and accept taps and gestures, so clinicians can move through the interface without crowding the bedside.",
      },
      {
        title: "Turbine with side-stream cooling",
        body: "A lightweight blower is designed for a short rise time. An independent side-stream cooling path keeps inspiratory gas near room temperature, and the turbine carries a lifetime guarantee regardless of runtime.",
      },
      {
        title: "Closed-loop FiO2",
        body: "With a generic SpO2 probe connected, FiO2 can follow a range set by the clinical team. The aim is adequate oxygenation with less risk of over-oxygenation, and a clearer path toward weaning.",
      },
      {
        title: "Proximal sensing from adult to neonate",
        body: "A proximal flow sensor reads flow, pressure, and temperature close to the patient, with dead space under 1 ml and flow detection down to 0.01 L/min. Neonatal modes are volume-focused.",
      },
      {
        title: "Alarms that carry across the unit",
        body: "A large multi-colour LED bar is meant to show alarm priority from across the room, so a warning is not left to a small icon on the screen.",
      },
      {
        title: "Integrated nebulizer",
        body: "An inbuilt, flow-corrected nebulizer can be connected in the patient circuit. The ventilator accounts for the extra flow so nebulization is less likely to cause a false trigger.",
      },
    ],
    specs: [
      { label: "Patient groups", value: "Adult, paediatric, neonatal" },
      { label: "Drive", value: "Turbine, side-stream cooled" },
      { label: "Display", value: "24-inch or 15-inch multi-touch" },
      {
        label: "Modes",
        value:
          "PC-CMV, PC-AC, PC-SIMV/PS, PC-PSV, VC-CMV, VC-AC, VC-SIMV/PS, CPAP/PS, BPAP, HFNC, AI-VENT, n-CPAP/PS, NIPPV, NC-IPPV, n-HFNC",
      },
      { label: "Volume support", value: "V-TAS in pressure-controlled modes" },
      { label: "Oxygen sensing", value: "Contactless sensor, no routine replacement" },
      { label: "Dimensions", value: "152 × 46 × 42 cm" },
      { label: "Weight", value: "45 kg" },
      { label: "Manufacturing licence", value: company.licence },
    ],
  },
  {
    slug: "agvac-suction",
    name: "AGVAC SUCTION",
    category: "Surgical suction",
    headline: "Flow-controlled suction for the operating theatre",
    summary:
      "AGVAC is a medical suction system that sets both vacuum and flow. It is aimed at theatres that need repeatable suction, a clear digital readout, and an exhaust path that filters aerosol before it leaves the pump.",
    highlights: [
      "Flow selectable from 30 to 60 LPM",
      "Vacuum set to 1 mmHg",
      "5-inch backlit display",
      "Exhaust viral filter",
    ],
    features: [
      {
        title: "Vacuum and flow, both settable",
        body: "Most suction pumps control vacuum alone. AGVAC also lets the team choose flow between 30 and 60 LPM, so suction can be matched to the procedure instead of running flat out.",
      },
      {
        title: "Regulator with a lock",
        body: "Vacuum can be set down to 1 mmHg and locked, so the level does not drift if the control is brushed during a case.",
      },
      {
        title: "Readable from ten feet",
        body: "A 5-inch backlit display shows flow and pressure as numbers and as a gauge, sized to be read from about ten feet away.",
      },
      {
        title: "Three jars, including an emergency jar",
        body: "Two jars are configurable from 1 to 5 litres. A third emergency jar is there so fluid does not overflow the collection path. Jar selection is a one-touch lever.",
      },
      {
        title: "Exhaust viral filter",
        body: "Suction can push micro-aerosols out of the exhaust. AGVAC filters that exhaust so less of it reaches the people working around the field.",
      },
      {
        title: "Smart foot control",
        body: "A foot switch runs suction in the usual way. A simple foot gesture can also latch suction on until the next press, which cuts down on holding the pedal through a long case.",
      },
    ],
    specs: [
      { label: "Flow range", value: "30–60 LPM" },
      { label: "Vacuum resolution", value: "1 mmHg, with lock" },
      { label: "Display", value: "5-inch backlit" },
      { label: "Collection", value: "Two configurable jars, 1–5 L, plus emergency jar" },
      { label: "Exhaust", value: "Viral filter on pump exhaust" },
      { label: "Mobility", value: "Brake-assisted wheels and grab handle" },
      { label: "Upkeep", value: "Inbuilt service reminder" },
      { label: "Warranty", value: "1 year warranty and service" },
    ],
  },
  {
    slug: "agvac-intelli",
    name: "AGVAC Intelli",
    category: "Compact ICU ventilator",
    headline: "A compact ICU ventilator for theatres and smaller units",
    summary:
      "AGVAC Intelli is the next ventilator in the Vytalix range: a smaller intensive-care platform for hospitals that need critical-care ventilation without the footprint of a full-size ICU tower. It is in development and not yet available for order.",
    status: "Coming soon",
    highlights: [
      "Compact ICU footprint",
      "Built for everyday critical care",
      "Same clinical family as AGVAC PRO",
      "Not yet released",
    ],
    features: [
      {
        title: "Sized for more rooms",
        body: "Intelli is being developed for ICUs, step-down units, and theatres where floor space and sightlines are tight, and a full tower is more machine than the bed needs.",
      },
      {
        title: "Same clinical intent",
        body: "The product sits in the same family as AGVAC PRO: mechanical ventilation for patients who need controlled support, with a simpler physical presence at the bedside.",
      },
      {
        title: "Specifications still opening",
        body: "Modes, display, and gas-delivery details will be published with the clinical release. Until then, Intelli is listed so hospitals can follow the programme and request a briefing.",
      },
    ],
    specs: [
      { label: "Status", value: "In development" },
      { label: "Category", value: "Compact ICU ventilator" },
      { label: "Availability", value: "Not yet available for order" },
    ],
  },
  {
    slug: "divo-100",
    name: "DIVO 100",
    category: "DVT prevention",
    headline: "Sequential compression for clot prevention at the bedside",
    summary:
      "DIVO 100 is a deep-vein thrombosis prevention pump. Sequential chambers move blood along the limb, with a large display, mutable alarms, and sleeves that can be mixed on the same patient.",
    highlights: [
      "Three-chamber sequential sleeves",
      "5-inch backlit display",
      "Mutable, priority-coded alarms",
      "Mixed garments on one patient",
    ],
    features: [
      {
        title: "Sequential chambers",
        body: "The sleeve uses three chambers that inflate in sequence, so the pump applies pressure and also moves blood in the intended direction.",
      },
      {
        title: "Pressure you can see",
        body: "A digital pressure sensor feeds a 5-inch backlit display, so the set therapy is visible from the bedside rather than inferred from a dial.",
      },
      {
        title: "Alarms that can be lived with",
        body: "Disconnection, kinked tubing, and other reminders are loud enough for a busy ICU and can be quieted for home use. Alarms can be muted briefly while the team corrects the cause. An LED cluster shows priority, amber for lower alerts and red for high-priority alarms.",
      },
      {
        title: "Sleeves that match the patient",
        body: "Different garments can run at the same time — a calf sleeve on one limb and a foot sleeve on the other — including when only one limb can be treated.",
      },
      {
        title: "Made to sit on a bed rail",
        body: "Anti-kink tubing, one-touch connectors, a silicone grab handle, and a mount that clips to common medical beds keep the pump out of the working space.",
      },
    ],
    specs: [
      { label: "Therapy", value: "Sequential pneumatic compression" },
      { label: "Chambers", value: "3, activated in sequence" },
      { label: "Display", value: "5-inch backlit" },
      { label: "Alarms", value: "Disconnection, kink, and reminders; momentary mute" },
      { label: "Garments", value: "Individual selection, including mixed sleeve types" },
      { label: "Tubing", value: "Anti-kink material, one-touch lock connectors" },
      { label: "Mounting", value: "Bed snap-fit and tabletop use" },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export const posts = [
  {
    slug: "what-hospitals-ask-of-an-icu-ventilator",
    title: "What hospitals ask of an ICU ventilator before they buy",
    date: "12 March 2026",
    read: "6 min",
    category: "Ventilation",
    excerpt:
      "A buying conversation in an Indian ICU rarely starts with a mode list. It starts with who the ventilator must treat, how it is serviced, and whether the team can see an alarm from the door.",
    sections: [
      {
        heading: "One machine, three ages of patient",
        paragraphs: [
          "District hospitals and teaching ICUs often ventilate adults through the week and a neonate without warning. A platform that stops at paediatric tidal volumes forces a second machine into a room that may not have one.",
          "AGVAC PRO is specified for adult, paediatric, and neonatal patients, with a proximal sensor whose dead space is under a millilitre. That is the practical question behind the spec sheet: can the same ventilator stay with the patient if the case changes.",
        ],
      },
      {
        heading: "Information has to travel further than the screen",
        paragraphs: [
          "Night cover in many units is thin. AGVAC PRO is offered with a 24-inch or a 15-inch display, so the screen can match the bay. A large multi-colour alarm bar helps the person who is two beds away and cannot leave the patient they are with.",
          "When teams evaluate ventilators, it is worth standing at the door of the bay and asking what they can still read. If the answer is only a small amber icon, the device is quieter than the unit needs.",
        ],
      },
      {
        heading: "The cost that arrives after installation",
        paragraphs: [
          "Oxygen cells that expire every six to twelve months, and turbines that overheat on long runs, become line items the tender never showed. AGVAC PRO uses a contactless oxygen sensor and a side-stream cooled blower with a lifetime turbine guarantee.",
          "Those choices do not replace a service contract. They do change how often a bedside is waiting on a part. Vytalix publishes free service during the warranty period for this ventilator, and hospitals should still confirm response time for their city before they award.",
        ],
      },
    ],
  },
  {
    slug: "suction-is-a-setting-not-a-switch",
    title: "In the operating theatre, suction is a setting, not a switch",
    date: "2 February 2026",
    read: "5 min",
    category: "Operating theatre",
    excerpt:
      "Vacuum-only pumps make the theatre choose between too little and too much. Flow control, a locked regulator, and a filtered exhaust change who is protected during a case.",
    sections: [
      {
        heading: "Flow and vacuum do different jobs",
        paragraphs: [
          "Vacuum decides how hard the pump pulls. Flow decides how much volume it moves. A neurosurgical field and a general surgical field do not want the same pair of numbers, and a dial marked only in rough bands makes the difference a guess.",
          "AGVAC lets the team set flow between 30 and 60 litres a minute and vacuum down to a single millHg, then lock it. The lock matters because the regulator sits where gowns, leads, and elbows pass all day.",
        ],
      },
      {
        heading: "The exhaust is part of the sterile field",
        paragraphs: [
          "Fluid is collected in the jar. Aerosol is what leaves with the exhaust air. Conventional pumps can put that aerosol back into the room the team is breathing.",
          "AGVAC puts a viral filter on the exhaust. It does not replace theatre ventilation or personal protection. It closes one path that older pumps leave open.",
        ],
      },
      {
        heading: "Hands are already full",
        paragraphs: [
          "A foot control that must be held down for the length of a dissection tires the person who is also retracting. A latch gesture keeps suction running until the next press.",
          "Collection is the other quiet failure. Two configurable jars and a third emergency jar are there so a full canister does not become an overflow in the middle of a case. A service reminder on the device is how that hardware stays at the spec the theatre bought.",
        ],
      },
    ],
  },
  {
    slug: "sequential-compression-at-the-bedside",
    title: "Sequential compression only works if the bedside can live with it",
    date: "18 December 2025",
    read: "4 min",
    category: "Perioperative care",
    excerpt:
      "DVT pumps fail in ordinary ways: a kinked tube, a sleeve on the wrong limb, an alarm nobody can silence long enough to fix. The design of DIVO 100 starts from those failures.",
    sections: [
      {
        heading: "Sequence is the therapy",
        paragraphs: [
          "A single cuff that inflates and dumps applies pressure. Chambers that inflate in order also move blood along the limb. DIVO 100 uses a three-chamber sleeve for that sequential pattern.",
          "The pressure being delivered is shown on a 5-inch display. If the number is not visible from the bed, staff learn to trust the device instead of checking it.",
        ],
      },
      {
        heading: "Patients are not symmetrical",
        paragraphs: [
          "One limb may need a calf sleeve and the other a foot sleeve. Some patients have only one limb that can be treated. A pump that insists on a matched pair cannot follow the prescription.",
          "DIVO 100 selects garments independently, including a single sleeve. Tubing is specified to resist kinking at a tight bend, which is where intermittent pneumatic compression usually goes quiet.",
        ],
      },
      {
        heading: "Alarms have to be correctable",
        paragraphs: [
          "An alarm that cannot be muted for a moment gets silenced with a pillow, and then it protects nobody. DIVO 100 allows a brief mute while the tube, connector, or sleeve is put right, and uses amber and red light so priority is visible from around the bed.",
          "The pump mounts on common bed rails and can sit on a table. A device on the floor, under the pendant, is the one whose alarm is discovered late.",
        ],
      },
    ],
  },
  {
    slug: "designed-in-noida-since-2018",
    title: "Designed in Noida, for the wards that have to make equipment last",
    date: "9 August 2025",
    read: "5 min",
    category: "Company",
    excerpt:
      "Vytalix Medical began as a conversation between a neurosurgeon and a robotics engineer. The brief has not changed since 2018: critical-care devices with serious engineering, priced so more hospitals can own them.",
    sections: [
      {
        heading: "Two names in the company",
        paragraphs: [
          "AgVa is built from the names of its founders: Ag from Dr Deepak Agarwal, a neurosurgeon at AIIMS New Delhi, and Va from Prof. Diwakar Vaish, a robotics scientist. Vytalix Medical is the name on the public site. D&D Healthcare is the company behind the devices.",
          "The work started from cases they could see directly. Equipment that was excellent and out of reach, or affordable and clinically thin. The space between those two is where the product line still sits.",
        ],
      },
      {
        heading: "A half-acre of development, not a brochure address",
        paragraphs: [
          "The headquarters in Noida includes a research and development facility on about half an acre. Ventilators, suction pumps, and compression systems are developed there, close to the service team that later sees the same machines in hospitals.",
          "That proximity is the unglamorous advantage of building in India for Indian ICUs. Power, dust, training time, and the distance to the next spare part are design inputs, not footnotes after a foreign launch.",
        ],
      },
      {
        heading: "What we will not invent on this site",
        paragraphs: [
          "We do not publish hospital counts we cannot stand behind, and we do not treat placeholder testimonials as clinical evidence. The devices have a manufacturing licence, a published address, and a service line. Those are the facts a materials committee can check.",
          "AGVAC Intelli, the compact ventilator, is listed as coming soon because that is its real status. If you want a briefing when specifications are fixed, the contact page is the right door.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export const values = [
  {
    title: "The patient stays in the spec",
    body: "Display size, alarm priority, dead space, and exhaust filtration are treated as clinical requirements, not styling.",
  },
  {
    title: "Premium hardware, reachable price",
    body: "The founding brief is unchanged: critical-care technology that a wider set of Indian hospitals can buy and keep running.",
  },
  {
    title: "Service is part of the device",
    body: "A ventilator without a person who will come to the hospital is a partial product. Warranty service is how that promise is kept.",
  },
];
