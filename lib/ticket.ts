import { isPincode } from "@/lib/careers";

export const REQUEST_TYPES = ["Service", "Issue in device"] as const;
export type RequestType = (typeof REQUEST_TYPES)[number];

export const WARRANTY_ANSWERS = ["Yes", "No"] as const;
export type WarrantyAnswer = (typeof WARRANTY_ANSWERS)[number];

export const ISSUE_TYPES = ["Software", "Hardware", "Machine Damage"] as const;
export type IssueType = (typeof ISSUE_TYPES)[number];

type TicketBase = {
  name: string;
  phone: string;
  serialNumber: string;
  logDeviceId: string | null;
  hospitalName: string;
  addressLine1: string;
  pincode: string;
  city: string;
  district: string;
};

export type TicketRequest =
  | (TicketBase & { requestType: "Service"; inWarranty: WarrantyAnswer })
  | (TicketBase & { requestType: "Issue in device"; issueType: IssueType });

export function parseTicketRequest(input: unknown): { data: TicketRequest } | { error: string } {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const text = (key: string, max: number) => {
    const value = source[key];
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };

  const name = text("name", 120);
  if (!name) return { error: "Enter your name." };

  const phone = text("phone", 24).replace(/[\s()-]/g, "");
  if (!/^\+?\d{10,13}$/.test(phone)) return { error: "Enter a valid phone number with at least 10 digits." };

  const serialNumber = text("serialNumber", 80);
  if (!serialNumber) return { error: "Enter the device serial number." };
  if (serialLastFour(serialNumber).length !== 4) {
    return { error: "Enter a device serial number that includes at least 4 digits." };
  }

  const logDeviceIdRaw = text("logDeviceId", 8);
  if (logDeviceIdRaw && !/^\d{4}$/.test(logDeviceIdRaw)) {
    return { error: "Enter only the last 4 digits of the LOG Device ID, or leave it blank." };
  }
  const logDeviceId = logDeviceIdRaw || null;

  const hospitalName = text("hospitalName", 200);
  if (!hospitalName) return { error: "Enter the hospital name." };

  const addressLine1 = text("addressLine1", 300);
  if (!addressLine1) return { error: "Enter the address." };

  const pincode = text("pincode", 6);
  if (!isPincode(pincode)) return { error: "Enter a valid 6-digit pincode." };

  const city = text("city", 120);
  const district = text("district", 120);
  if (!city || !district) return { error: "Enter the city and district." };

  const base = { name, phone, serialNumber, logDeviceId, hospitalName, addressLine1, pincode, city, district };

  if (source.requestType === "Service") {
    const inWarranty = WARRANTY_ANSWERS.find((item) => item === source.inWarranty);
    if (!inWarranty) return { error: "Select whether the device is in warranty." };
    return { data: { ...base, requestType: "Service", inWarranty } };
  }

  if (source.requestType === "Issue in device") {
    const issueType = ISSUE_TYPES.find((item) => item === source.issueType);
    if (!issueType) return { error: "Select the issue type." };
    return { data: { ...base, requestType: "Issue in device", issueType } };
  }

  return { error: "Select Service or Issue in device." };
}

/** Last four digits in the serial number, in the order they appear. */
export function serialLastFour(serialNumber: string) {
  return serialNumber.replace(/\D/g, "").slice(-4);
}

/** VYT + day + month in India + the last four digits of the device serial number. */
export function ticketId(serialNumber: string, now = new Date()) {
  const lastFour = serialLastFour(serialNumber);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
  }).formatToParts(now);
  const day = parts.find((part) => part.type === "day")?.value ?? "";
  const month = parts.find((part) => part.type === "month")?.value ?? "";
  return `VYT${day}${month}${lastFour}`;
}
