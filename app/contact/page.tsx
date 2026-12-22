import type { Metadata } from "next";
import type { ReactNode } from "react";
import TicketForm from "@/components/TicketForm";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Vytalix Medical in Noida to create a service or device-issue ticket for an installed device.",
};

const icon = "h-5 w-5";
const icons = {
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={icon} aria-hidden>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={icon} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  support: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={icon} aria-hidden>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <path d="M4 14a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2zM20 14a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2z" />
      <path d="M17 18v1a2 2 0 0 1-2 2h-3" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={icon} aria-hidden>
      <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  ),
};

function Row({ href, icon, label, children, note }: { href?: string; icon: ReactNode; label: string; children: ReactNode; note?: string }) {
  const body = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-burgundy transition-colors group-hover:bg-burgundy group-hover:text-white">{icon}</span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</span>
        <span className="mt-1 block break-words text-[17px] font-semibold leading-snug">{children}</span>
        {note && <span className="mt-0.5 block text-sm text-muted">{note}</span>}
      </span>
    </>
  );
  const row = "group flex items-start gap-4 px-6 py-5 max-sm:px-5";
  return <li className="border-b border-line last:border-b-0">{href ? <a href={href} className={`${row} hover:bg-paper/50`}>{body}</a> : <div className={row}>{body}</div>}</li>;
}

export default function ContactPage() {
  const address = company.address.join(", ");
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-[1180px] px-6 py-20 max-md:py-12 lg:px-8">
        <div className="grid items-start gap-12 max-lg:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-burgundy">Contact Us</p>
            <h1 className="display mt-4 max-w-[12ch]">Talk to the team in Noida</h1>
            <p className="mt-6 max-w-[42ch] text-lg leading-8 text-muted">
              Service visits and device issues start here. Create a ticket with the device details, and the support team will call you back.
            </p>

            <ul className="mt-10 overflow-hidden rounded-[1.6rem] bg-white">
              <Row href={`tel:${company.phoneTel}`} icon={icons.phone} label="Phone">{company.phoneDisplay}</Row>
              <Row href={`mailto:${company.email}`} icon={icons.mail} label="General enquiries">{company.email}</Row>
              <Row href={`mailto:${company.supportEmail}`} icon={icons.support} label="Service and support">{company.supportEmail}</Row>
              <Row icon={icons.pin} label="Office" note={`${company.address[1]}, ${company.address[2]}`}>{company.address[0]}</Row>
            </ul>
          </div>

          <div id="ticket" className="scroll-mt-24 rounded-[1.8rem] bg-white p-8 shadow-[0_24px_60px_-28px_rgba(128,52,78,0.28)] max-sm:p-5">
            <h2 className="text-2xl font-semibold tracking-tight text-burgundy">Create Ticket</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Share the device and hospital details. Choose Service if you need a visit, or Issue in device if something is wrong with the machine.
            </p>
            <div className="mt-7">
              <TicketForm />
            </div>
          </div>
        </div>

        <section aria-labelledby="visit-title" className="relative mt-16 overflow-hidden rounded-[1.8rem] bg-white max-md:mt-12">
          <iframe
            title={`Map of ${company.address[0]}, Noida`}
            className="block h-[420px] w-full border-0 max-md:h-72"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
          />
          <div className="absolute right-6 top-6 w-[340px] rounded-[1.4rem] bg-burgundy p-6 text-white shadow-[0_24px_50px_-20px_rgba(60,20,35,0.55)] max-md:static max-md:w-auto max-md:rounded-none">
            <h2 id="visit-title" className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Visit us</h2>
            <p className="mt-3 text-xl font-semibold">{company.address[0]}</p>
            <p className="mt-1 leading-7 text-white/80">{company.address[1]}, {company.address[2]}</p>
            <p className="mt-3 text-sm text-white/60">GST {company.gst}</p>
            <a href={directions} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-white px-5 text-[15px] font-medium text-burgundy hover:bg-paper">
              Get directions <span aria-hidden className="ml-1.5">↗</span>
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
