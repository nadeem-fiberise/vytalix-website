import Image from "next/image";
import { CalloutList, Callouts, cell, chem, DemoStrip, Details, Features, Figures, heading, ProductHero, SpecTable } from "@/components/ProductParts";
import Reveal from "@/components/Reveal";
import Ventilator3D from "@/components/Ventilator3D";

const DIR = "/products/avac-pro";

const figures = [
  { value: "24-inch", label: "multi-touch colour display" },
  { value: "2–2000 ml", label: "tidal volume, neonate to adult" },
  { value: "Up to 3 hours", label: "battery backup" },
  { value: "H13 HEPA", label: "inspiratory filter" },
];

// `at` is the label's height beside the model in its front view, in percent.
const callouts = {
  left: [
    { at: 12, label: "24-inch large display" },
    { at: 38, label: "Unbreakable glass body" },
    { at: 58, label: "True aluminium construction" },
    { at: 80, label: "Silent operation" },
  ],
  right: [
    { at: 0, label: "Large alarm LED" },
    { at: 16, label: "All loops" },
    { at: 30, label: "SpO₂ connectors" },
    { at: 48, label: "Sturdy grab handle" },
    { at: 78, label: "Turbine guaranteed for lifetime*" },
    { at: 95, label: "Lockable wheels" },
  ],
};

const modes = [
  { group: "Volume controlled", items: ["VC-CMV", "VC-AC", "VC-SIMV (PS)"] },
  { group: "Pressure controlled", items: ["PC-CMV", "PC-AC", "PC-SIMV", "PSV"] },
  { group: "Intelligent ventilation", items: ["AI-VENT"] },
  { group: "Non-invasive", items: ["PC-BPAP", "CPAP/PS"] },
  { group: "High flow", items: ["HFNC"] },
  { group: "Neonatal", items: ["nCPAP", "nBPAP", "nHFNC"] },
];

const features = [
  {
    title: "24-inch multi-touch display",
    body: "All the information sits at your fingertips and stays visible from a distance. Every graph and loop is easier to read on the large screen, and the touchscreen responds to both taps and gestures.",
    image: "display.jpg",
    alt: "AGVAC PRO display showing pressure, volume and flow waveforms with patient readings",
  },
  {
    title: "Turbine guaranteed for a lifetime*",
    body: "The redesigned, lightweight blower reacts quickly, which shortens the rise time and adds to patient comfort. A side-stream system cools it through its own separate channel, so gas reaches the patient at room temperature.",
    image: "turbine.jpg",
    alt: "Turbine blower in a clear housing",
  },
  {
    title: "Closed-loop FiO₂ control",
    body: "Connect a generic SpO₂ probe and the ventilator adjusts FiO₂ within the range set by the medical team. It is designed to keep the patient adequately oxygenated while reducing the chance of over-oxygenation, and to support weaning.",
    image: "readings.jpg",
    alt: "Close view of the screen with SpO2, respiratory rate, PEEP, PIP, VTe and FiO2 readings",
  },
  {
    title: "From adults to neonates",
    body: "A proximal flow sensor reads flow, pressure and temperature right beside the patient, which avoids errors caused by leakage and compression. Dead space is under 1 ml and it detects flow as low as 0.01 L/min. The neonatal modes are volume focused.",
    image: "neonatal-sensor.jpg",
    alt: "Proximal flow sensor: a small circuit board between two clear tubes",
  },
  {
    title: "Emergencies never go unnoticed",
    body: "In intensive care, reaction time is crucial. A large multi-colour LED bar sits above the display, so staff can judge how serious an alarm is and respond from a good distance.",
    image: "alarm-led.jpg",
    alt: "AGVAC PRO with the LED bar above the display lit red",
  },
];

const details = [
  {
    title: "Inbuilt nebulizer",
    body: "Connects easily to the patient’s nebulizer circuit. The ventilator compensates for the extra flow, which helps prevent false triggers during nebulization.",
    image: "nebulizer.jpg",
    alt: "Clear nebulizer cup with a green core",
  },
  {
    title: "Lifetime O₂ sensor",
    body: "Traditional oxygen sensors need replacing every 6 to 12 months. This contactless sensor is designed never to need replacement.",
    image: "oxygen-sensor-port.jpg",
    alt: "Front panel port with its connector removed beside it",
  },
  {
    title: "H13 HEPA inspiratory filter",
    body: "Filters the air before it reaches the patient, helping to protect both the patient’s gases and the inside of the ventilator.",
    image: "hepa-filter.jpg",
    alt: "HEPA filter sliding out of the side of the ventilator",
  },
  {
    title: "True aluminium construction",
    body: "High-grade aluminium surfaces are rustproof and easy to maintain, with a service life of over 20 years for the outer body.",
    image: "aluminium-body.jpg",
    alt: "Aluminium body and grab handle of the ventilator",
  },
];

const description: { label: string; value: string }[] = [
  { label: "Patient age group", value: "Adult, paediatric, neonatal" },
  { label: "Dimensions", value: "152 × 46 × 42 cm" },
  { label: "Weight", value: "45 kg approx." },
  { label: "V-TAS", value: "Ensures desired tidal volume delivery in all pressure modes" },
  { label: "Smart FiO₂", value: "Automatically titrates FiO₂ based on the patient’s SpO₂" },
  { label: "Battery backup", value: "Up to 3 hours" },
  { label: "Screen", value: "24-inch multi-touch full-colour display" },
  { label: "Monitoring", value: "Standard: SpO₂ and heart rate" },
  { label: "Turbine life", value: "Guaranteed for life*" },
  { label: "Filtration", value: "H13 HEPA filter" },
];

const functions: { name: string; adult: string; pediatric: string; neonatal: string }[] = [
  { name: "Tidal volume", adult: "200 to 2000 ml", pediatric: "50 to 500 ml", neonatal: "2 to 100 ml" },
  { name: "Respiratory rate", adult: "2 to 60", pediatric: "2 to 60", neonatal: "12 to 100" },
  { name: "Trigger flow", adult: "1 to 20 LPM", pediatric: "1 to 20 LPM", neonatal: "0.1 to 5 LPM" },
  { name: "Pressure support", adult: "0 to 40 cmH₂O", pediatric: "0 to 40 cmH₂O", neonatal: "3 to 35 cmH₂O" },
  { name: "Inspiratory pressure", adult: "1 to 60 cmH₂O", pediatric: "1 to 60 cmH₂O", neonatal: "3 to 40 cmH₂O" },
  { name: "PEEP", adult: "0 to 30 cmH₂O", pediatric: "0 to 30 cmH₂O", neonatal: "0 to 20 cmH₂O" },
  { name: "Inspiratory time", adult: "0.3 to 3.5 sec", pediatric: "0.3 to 3.5 sec", neonatal: "0.1 to 1.5 sec" },
  { name: "Vt apnea", adult: "200 to 2000 ml", pediatric: "50 to 500 ml", neonatal: "2 to 100 ml" },
  { name: "RR apnea", adult: "10 to 60", pediatric: "10 to 60", neonatal: "12 to 100" },
  { name: "Time apnea", adult: "20 to 60 sec", pediatric: "20 to 60 sec", neonatal: "20 to 60 sec" },
  { name: "Trigger exp", adult: "0 to 75%", pediatric: "0 to 75%", neonatal: "0 to 75%" },
];

export default function AvacProPage() {
  return (
    <article className="overflow-hidden bg-white text-ink">
      <ProductHero
        kicker="Universal ICU ventilator"
        name="AGVAC PRO"
        tagline="Powerful. Versatile. Robust."
        intro="One turbine ventilator for adult, paediatric and neonatal intensive care, with invasive, non-invasive and high-flow modes."
        device="Ventilator"
      >
        <Image
          src="/products/avac-pro-angle-flipped.png"
          alt="AGVAC PRO ventilator on lockable wheels, seen at an angle"
          fill
          preload
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-contain object-bottom py-6"
        />
      </ProductHero>

      <Figures items={figures} />

      <section aria-labelledby="overview-title" className="mx-auto max-w-[1240px] px-6 py-16 lg:px-8 lg:py-20">
        <h2 id="overview-title" className={`${heading} text-center text-burgundy`}>Designed around the bedside</h2>
        <div className="mt-10 grid md:grid-cols-[1fr_auto_1fr] md:gap-2">
          <Callouts side="left" items={callouts.left} />
          <Ventilator3D className="-mx-6 h-[600px] md:mx-0 md:h-[700px] md:w-[360px] lg:w-[420px]" />
          <Callouts side="right" items={callouts.right} />
        </div>
        <CalloutList items={[...callouts.right, ...callouts.left]} />
      </section>

      <section aria-labelledby="modes-title" className="bg-burgundy text-white">
        <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-8 lg:py-20">
          <Reveal effect="rise">
            <h2 id="modes-title" className={heading}>All the modes that you can imagine</h2>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-white/85">
              Volume, pressure, intelligent, non-invasive and high-flow ventilation in one machine, for every patient group.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modes.map((mode) => (
              <div key={mode.group} className="rounded-[1.4rem] bg-white/10 p-6">
                <h3 className="text-base font-medium text-white/85">{mode.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {mode.items.map((item) => (
                    <li key={item} className="rounded-full bg-white px-4 py-1.5 text-[15px] font-semibold text-burgundy">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Features dir={DIR} items={features} />

      <Details title="Built to last, easy to maintain" dir={DIR} items={details} />

      <section id="specifications" aria-labelledby="spec-title" className="mx-auto max-w-[1240px] scroll-mt-20 px-6 py-16 lg:px-8 lg:py-20">
        <h2 id="spec-title" className={`${heading} text-burgundy`}>Technical specifications</h2>
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SpecTable caption="General" rows={description} />
          <div role="region" aria-label="Settings by patient group" tabIndex={0} className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-[15px] leading-6 max-md:min-w-0 max-md:table-fixed max-md:text-[13px] max-md:leading-5">
              <caption className="pb-3 text-left text-lg font-semibold">Settings by patient group</caption>
              <thead>
                <tr className="bg-paper text-burgundy">
                  {["Function", "Adult", "Paediatric", "Neonatal"].map((name) => (
                    <th key={name} scope="col" className="px-4 py-3 font-semibold max-md:px-2">{name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {functions.map((row) => (
                  <tr key={row.name}>
                    <th scope="row" className={`${cell} font-semibold`}>{row.name}</th>
                    <td className={cell}>{chem(row.adult)}</td>
                    <td className={cell}>{chem(row.pediatric)}</td>
                    <td className={cell}>{chem(row.neonatal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-6 text-sm leading-6">* Ask our team for the guarantee terms.</p>
      </section>

      <DemoStrip title="See AGVAC PRO in your ICU" device="Ventilator" />
    </article>
  );
}
