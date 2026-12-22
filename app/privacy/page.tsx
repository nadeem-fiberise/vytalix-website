import type { Metadata } from "next";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Vytalix Medical handles information sent through this website.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 max-md:px-6 max-md:py-12">
      <h1 className="text-4xl font-semibold tracking-tight">Privacy</h1>
      <div className="mt-6 space-y-4 text-base leading-8 text-muted">
        <p>
          This website does not run an account system. When you create a support ticket, we store your name, phone number, device serial number, hospital name, and address with pincode, city, district and state. If you enter it, we also store the last 4 digits of the LOG Device ID. For a service request we also store whether the device is in warranty. For a device issue we also store the issue type. We use this so the support team can call you and work on the device.
        </p>
        <p>
          When you book a demo, we store your device choice, name, phone number, and whether you are a hospital admin or a dealer. For hospitals we also store the hospital name, address with pincode, city, district and state, and your designation. For dealers we also store the business name, the same address details, and quantity of devices. We use this to call you and arrange the demo.
        </p>
        <p>
          Career applications are different. When you upload a resume on the careers page, we store your name, email, phone, department, notice period, current pincode, city and state, and the PDF resume so the hiring team can review the application. The resume file is kept in a Vytalix folder in our storage, and the application record is kept in our careers database.
        </p>
        <p>
          If you email or call us, we use what you send to answer the enquiry, arrange a demo, process an application, or support a device. We do not sell that information.
        </p>
        <p>
          The office address, phone number, and GST registration on this site are published so hospitals and candidates can reach {company.legal}. Questions about your information can be sent to {company.email}.
        </p>
        <p>
          A necessary cookie remembers whether you accepted cookies or saved cookie settings. Optional analytics cookies stay off unless you allow them in Cookie settings. You can change or withdraw that choice at any time from Cookie settings in the footer, or from the banner if it is shown again.
        </p>
      </div>
    </div>
  );
}
