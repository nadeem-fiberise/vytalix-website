import Image from "next/image";
import { CalloutList, Callouts, DemoStrip, Details, Features, Figures, heading, ProductHero, SpecTable, swipeItem, swipeRow } from "@/components/ProductParts";
import AutoSwipe from "@/components/AutoSwipe";
import Reveal from "@/components/Reveal";

const DIR = "/products/agvac-suction";

const figures = [
  { value: "30–60 LPM", label: "selectable suction flow" },
  { value: "1 mmHg", label: "vacuum setting precision" },
  { value: "5-inch", label: "backlit digital display" },
  { value: "2 + 1 jars", label: "two collection jars and a safety jar" },
];

// `at` is the label's height on the front picture, in percent.
const callouts = {
  left: [
    { at: 17, label: "5-inch backlit display" },
    { at: 28, label: "Quick action buttons" },
    { at: 45, label: "Pure aluminium construction" },
    { at: 63, label: "Two collection jars" },
    { at: 88, label: "Brake-assisted wheels" },
  ],
  right: [
    { at: 4, label: "One-touch jar selector" },
    { at: 14, label: "Precise vacuum control" },
    { at: 23, label: "Accessory grab handle" },
    { at: 45, label: "Exhaust viral filter (rear)" },
    { at: 63, label: "Third safety jar (rear)" },
  ],
};

const features = [
  {
    title: "Control the flow, not just the vacuum",
    body: "Most suction pumps only let you set the vacuum. AGVAC also lets you choose the flow, from 30 to 60 LPM, to suit the procedure. The vacuum regulator adjusts in steps as fine as 1 mmHg, then locks so the level cannot be changed by accident.",
    image: "vacuum-control.jpg",
    alt: "Vacuum pressure knob with the speed and power save buttons below it",
  },
  {
    title: "Readings you can see across the theatre",
    body: "A digital sensor measures the vacuum in real time. The 5-inch backlit display shows pressure and flow as clear numbers, with a gauge for a quick check, and is designed to be read from 10 feet away.",
    image: "pump-display.jpg",
    alt: "Blue backlit display with vacuum pressure and suction flow readings",
  },
  {
    title: "Cleaner air for the surgical team",
    body: "Suction can create tiny airborne droplets that leave through the pump’s exhaust. AGVAC passes that air through a viral filter, which captures most of these particles before the air returns to the room.",
    image: "exhaust-filter.jpg",
    alt: "Clear blue exhaust filter on the back of the pump",
  },
  {
    title: "Two jars to fill, one to protect",
    body: "Choose two collection jars from 1 to 5 litres each. A third safety jar guards against overflow, so fluid is kept away from the pump even during a long procedure.",
    image: "jars.jpg",
    alt: "Two clear collection jars with volume markings on either side of the stand",
  },
  {
    title: "Smart Foot keeps hands and feet free",
    body: "Use the foot switch in the usual way, or make a simple foot gesture to keep suction running until the next press. There is no need to hold the pedal down, which means less fatigue in long cases.",
    image: "foot-switch.jpg",
    alt: "Black foot switch with a textured pedal",
  },
];

const everyday = [
  { title: "Quiet and steady", body: "Damped motor mountings keep noise and vibration low." },
  { title: "Ready around the clock", body: "Built for 24×7 operation." },
  { title: "Safety alarms", body: "Built-in alarms alert the team when attention is needed." },
  { title: "Service reminder", body: "The pump tells you when its next service is due." },
  { title: "Your choice of units", body: "Switch the pressure unit to the one your team uses." },
  { title: "Easy to clean", body: "The rustproof body can be wiped with medical disinfectants." },
];

const views = [
  { image: "angle-left.jpg", alt: "AGVAC suction pump seen from the front left", label: "Front left" },
  { image: "side.jpg", alt: "AGVAC suction pump seen from the side", label: "Side" },
  { image: "angle-right.jpg", alt: "AGVAC suction pump seen from the front right", label: "Front right" },
];

const details = [
  {
    title: "One-touch jar selection",
    body: "Turn the lever towards a jar to select it. Its position shows which jar is in use.",
    image: "jar-selector.jpg",
    alt: "Black jar selector lever above the exhaust filter",
  },
  {
    title: "True aluminium body",
    body: "The outer casing is pure aluminium: sturdy, rustproof and made for daily hospital use.",
    image: "aluminium-body.jpg",
    alt: "Brushed aluminium side of the pump beside its front panel",
  },
  {
    title: "Accessory grab handles",
    body: "Move the pump easily, attach accessories, or wind up cables when they are not needed.",
    image: "grab-handle.jpg",
    alt: "Metal grab handle on the side of the pump",
  },
  {
    title: "Brake-assisted wheels",
    body: "Smooth wheels glide between rooms, and the brakes hold the pump where you need it.",
    image: "wheels.jpg",
    alt: "Two wheels with brake levers under the stand",
  },
];

const performance = [
  { label: "Suction flow", value: "30 to 60 LPM, user selectable" },
  { label: "Vacuum range", value: "0 to 750 mmHg" },
  { label: "Vacuum precision", value: "1 mmHg, with regulator lock" },
  { label: "Collection jars", value: "2 primary + 1 safety" },
  { label: "Jar volume", value: "1 to 5 litres, user selectable" },
  { label: "Exhaust", value: "Viral filter" },
];

const general = [
  { label: "Display", value: "5-inch backlit digital display" },
  { label: "Control", value: "Front panel and foot switch" },
  { label: "Construction", value: "Pure aluminium" },
  { label: "Power input", value: "220 V AC, 50 Hz" },
  { label: "Dimensions", value: "500 × 420 × 1090 mm" },
  { label: "Weight", value: "25 kg approx." },
];

export default function SuctionPage() {
  return (
    <article className="overflow-hidden bg-white text-ink">
      <ProductHero
        kicker="Medical suction pump"
        name="AGVAC SUCTION"
        tagline="Precise. Quiet. Reliable."
        intro="Flow-controlled suction for the operating theatre. Set the exact vacuum and flow each procedure needs, and see both at a glance."
        device="Suction Pump"
      >
        <Image
          src={`${DIR}/hero.png`}
          alt="AGVAC suction pump on a wheeled stand with two collection jars"
          fill
          preload
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-contain object-bottom py-6"
        />
      </ProductHero>

      <Figures items={figures} />

      <section aria-labelledby="overview-title" className="mx-auto max-w-[1240px] px-6 py-16 lg:px-8 lg:py-20">
        <h2 id="overview-title" className={`${heading} text-center text-burgundy`}>Every control where you need it</h2>
        <div className="mt-10 grid md:grid-cols-[1fr_auto_1fr] md:gap-2">
          <Callouts side="left" items={callouts.left} />
          <Image
            src={`${DIR}/front.jpg`}
            alt="AGVAC suction pump, front view"
            width={760}
            height={1330}
            sizes="360px"
            className="mx-auto h-[560px] w-auto md:mt-5 md:h-[590px]"
          />
          <Callouts side="right" items={callouts.right} />
        </div>
        <CalloutList items={[...callouts.right, ...callouts.left]} />
      </section>

      <section aria-labelledby="everyday-title" className="bg-burgundy text-white">
        <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-8 lg:py-20">
          <Reveal effect="rise">
            <h2 id="everyday-title" className={heading}>Made for long theatre lists</h2>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-white/85">
              The small things that keep suction dependable from the first case to the last.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {everyday.map((item) => (
              <li key={item.title} className="rounded-[1.4rem] bg-white/10 p-6">
                <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-white/85">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Features dir={DIR} items={features} />

      <section aria-labelledby="views-title" className="border-t border-line">
        <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-8 lg:py-20">
          <h2 id="views-title" className={`${heading} text-center text-burgundy`}>See it from every side</h2>
          <AutoSwipe label="Pictures of the pump" className={`mt-8 grid gap-8 sm:grid-cols-3 sm:gap-4 ${swipeRow}`}>
            {views.map((view) => (
              <li key={view.image} className={`text-center ${swipeItem}`}>
                <div className="relative mx-auto aspect-[2/3] max-w-[300px] sm:max-w-none">
                  <Image src={`${DIR}/${view.image}`} alt={view.alt} fill sizes="(min-width: 640px) 400px, 300px" className="object-contain" />
                </div>
                <p className="mt-3 text-[15px] font-medium">{view.label}</p>
              </li>
            ))}
          </AutoSwipe>
        </div>
      </section>

      <Details title="Easy to move, easy to manage" dir={DIR} items={details} />

      <section id="specifications" aria-labelledby="spec-title" className="mx-auto max-w-[1240px] scroll-mt-20 px-6 py-16 lg:px-8 lg:py-20">
        <h2 id="spec-title" className={`${heading} text-burgundy`}>Technical specifications</h2>
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
          <SpecTable caption="Suction performance" rows={performance} />
          <SpecTable caption="General" rows={general} />
        </div>
      </section>

      <DemoStrip title="See AGVAC SUCTION in your theatre" device="Suction Pump" />
    </article>
  );
}
