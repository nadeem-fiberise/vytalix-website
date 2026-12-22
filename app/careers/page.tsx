import type { Metadata } from "next";
import CareerApply from "@/components/CareerApply";
import { CareersHiringNoticeBanner, CareersHiringNoticeModal } from "@/components/CareersHiringNotice";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Work with Vytalix Medical in Noida on ICU ventilators, surgical suction, quality systems, and hospital service.",
};

const notes = [
  ["The work", "You would help design, build, service, or support ICU ventilators and surgical suction systems used in hospitals."],
  ["Who should apply", "Apply if you can work carefully with a released medical device, and you are willing to learn from clinicians, engineers, and the hospital floor."],
  ["After you apply", "Send a PDF resume. The Noida team reviews each application and replies when there is a suitable opening."],
];

export default function CareersPage() {
  return (
    <div className="bg-[#f6eef1]">
      <CareersHiringNoticeModal />

      <div className="mx-auto max-w-[1440px] px-6 py-16 max-md:py-12 lg:px-10 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:gap-16">
          <div>
            <p className="text-sm font-medium text-burgundy">Careers</p>
            <h1 className="display mt-3 max-w-[18ch]">
              Come and build the devices the ICU is still waiting for
            </h1>
            <p className="mt-5 max-w-[46ch] text-lg leading-8 text-muted">
              Vytalix is a young engineering and clinical team in Noida. The useful habits are independent thinking, care with a released device, and the willingness to stand in a hospital when something fails.
            </p>
            <a href="#apply" className="mt-6 inline-flex rounded-full bg-burgundy px-5 py-3 text-sm font-semibold text-white">
              Apply now
            </a>
          </div>

          <div className="grid gap-4">
            {notes.map(([title, body]) => (
              <article key={title} className="rounded-[1.4rem] bg-white p-5 lg:p-6">
                <h2 className="text-xl font-semibold">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
              </article>
            ))}
          </div>
        </div>

        <div id="apply" className="mt-12 scroll-mt-24">
          <CareerApply />
        </div>
      </div>

      <CareersHiringNoticeBanner />
    </div>
  );
}
