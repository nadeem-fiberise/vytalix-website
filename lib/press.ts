export type PressStory = {
  outlet: string;
  title: string;
  date: string;
  summary: string;
  url: string;
  /** Company product or facility picture. News photos need a licence from the outlet or agency. */
  image: { src: string; alt: string; fit?: "contain" };
};

// Headlines and dates are the publisher's own. Summaries are written by us, so keep them faithful to the article.
export const pressStories: PressStory[] = [
  {
    outlet: "Al Jazeera",
    title: "India’s toaster-sized ventilator to help in fight against virus",
    date: "2 April 2020",
    summary: "Reports demand booming, with production of the portable ventilator rising from 500 a month to 20,000.",
    url: "https://www.aljazeera.com/news/2020/4/2/indias-toaster-sized-ventilator-to-help-in-fight-against-virus",
    image: { src: "/covid/production-floor.jpg", alt: "Long production floor with staff at assembly stations on both sides" },
  },
  {
    outlet: "VICE",
    title: "This Toaster-Sized Ventilator Has Joined India’s Fight Against the Coronavirus",
    date: "3 April 2020",
    summary: "How a neurosurgeon and a robotics scientist built a 3.5 kg ventilator at a fraction of the usual price.",
    url: "https://www.vice.com/en/article/this-small-cheap-ventilator-has-joined-indias-fight-against-coronavirus/",
    image: { src: "/press/portable-ventilator.jpg", alt: "AgVa portable ventilator with its touchscreen on" },
  },
  {
    outlet: "Gulf News",
    title: "Toaster-sized ventilator from India helps hospitals in coronavirus fight",
    date: "2 April 2020",
    summary: "Tells the story of a family able to care for their son at home after five years in hospital.",
    url: "https://gulfnews.com/world/asia/india/toaster-sized-ventilator-from-india-helps-hospitals-in-coronavirus-fight-1.1585812127607",
    image: { src: "/press/assembly-line.jpg", alt: "Staff in blue uniforms working along an assembly line" },
  },
  {
    outlet: "Business Today",
    title: "Battle against coronavirus: Maruti ties up with AgVA Healthcare to produce 10,000 ventilators per month",
    date: "28 March 2020",
    summary: "Maruti Suzuki offers its suppliers and production experience, free of cost, to help AgVa aim for 10,000 units a month.",
    url: "https://www.businesstoday.in/auto/story/battle-against-coronavirus-maruti-ties-up-with-agva-healthcare-to-produce-10000-ventilators-per-month-253271-2020-03-28",
    image: { src: "/facility/manufacturing-floor.jpg", alt: "Manufacturing hall with a tall glass wall" },
  },
  {
    outlet: "Autocar Professional",
    title: "Maruti Suzuki joins forces with AgVa to produce ventilators to fight Covid-19",
    date: "28 March 2020",
    summary: "Explains the partnership: AgVa leads on technology and performance, Maruti Suzuki on components and quality control.",
    url: "https://www.autocarpro.in/news-national/maruti-suzuki-joins-forces-with-agva-to-produce-ventilators-to-fight-covid19-56010",
    image: { src: "/press/ventilator-range.jpg", alt: "Three AgVa ventilators: Advance Pure, Intelli Excellence and Advanced Excellence", fit: "contain" },
  },
  {
    outlet: "Man’s World India",
    title: "AgVa Healthcare Comes Up With Low Cost Ventilators To Aid Against COVID-19",
    date: "27 March 2020",
    summary: "Profiles the Noida startup and its plan to scale up a cost-effective ventilator that runs on room air.",
    url: "https://www.mansworldindia.com/more/news/agva-healthcare-covid-19",
    image: { src: "/press/advance-pure-pair.jpg", alt: "Two AgVa portable ventilators side by side" },
  },
  {
    outlet: "The Quint",
    title: "Low-Cost Health Tech: Your Phone Can Now Function As a Ventilator",
    date: "21 February 2019",
    summary: "Meets a long-term patient who went home from AIIMS with AgVa’s portable ventilator.",
    url: "https://www.thequint.com/fit/aiims-worlds-cheapest-portable-ventilator",
    image: { src: "/products/avac-pro/screen.png", alt: "Ventilator touchscreen showing breathing waveforms" },
  },
  {
    outlet: "Medical Dialogues",
    title: "Bravo: AIIMS Doctor, robotic engineer develop Cheapest pocket ventilator",
    date: "13 September 2017",
    summary: "Early coverage of the founders’ pocket ventilator, controlled from an Android app and piloted with patients at AIIMS.",
    url: "https://medicaldialogues.in/bravo-aiims-doctor-robotic-engineer-develop-cheapest-pocket-ventilator",
    image: { src: "/products/avac-pro/turbine.png", alt: "Ventilator turbine in a clear housing", fit: "contain" },
  },
];
