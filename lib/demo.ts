import { isPincode } from "@/lib/careers";

export const DEMO_DEVICES = ["Ventilator", "Suction Pump"] as const;
export type DemoDevice = (typeof DEMO_DEVICES)[number];

export const CUSTOMER_TYPES = ["Hospital Admin", "Dealer"] as const;
export type CustomerType = (typeof CUSTOMER_TYPES)[number];

export const MAX_QUANTITY = 100000;

// The demo form covers these products. Others are handled by the contact form.
const DEVICE_BY_PRODUCT: Record<string, DemoDevice> = {
  "avac-pro": "Ventilator",
  "agvac-suction": "Suction Pump",
};

export function demoDeviceFor(slug: string): DemoDevice | undefined {
  return DEVICE_BY_PRODUCT[slug];
}

type DemoBase = { device: DemoDevice; name: string; phone: string; addressLine1: string; pincode: string; city: string; district: string };

export type DemoRequest =
  | (DemoBase & { customerType: "Hospital Admin"; hospitalName: string; designation: string })
  | (DemoBase & { customerType: "Dealer"; businessName: string; quantity: number });

export function parseDemoRequest(input: unknown): { data: DemoRequest } | { error: string } {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const text = (key: string, max: number) => {
    const value = source[key];
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };

  const device = DEMO_DEVICES.find((item) => item === source.device);
  if (!device) return { error: "Select a device type." };

  const name = text("name", 120);
  if (!name) return { error: "Enter your name." };

  const phone = text("phone", 24).replace(/[\s()-]/g, "");
  if (!/^\+?\d{10,13}$/.test(phone)) return { error: "Enter a valid phone number with at least 10 digits." };

  const isHospital = source.customerType === "Hospital Admin";
  if (!isHospital && source.customerType !== "Dealer") {
    return { error: "Select whether you are a hospital admin or a dealer." };
  }

  const addressLine1 = text("addressLine1", 300);
  if (!addressLine1) return { error: `Enter the ${isHospital ? "hospital" : "business"} address.` };

  const pincode = text("pincode", 6);
  if (!isPincode(pincode)) return { error: "Enter a valid 6-digit pincode." };

  const city = text("city", 120);
  const district = text("district", 120);
  if (!city || !district) return { error: "Enter the city and district." };

  const base = { device, name, phone, addressLine1, pincode, city, district };

  if (isHospital) {
    const hospitalName = text("hospitalName", 200);
    const designation = text("designation", 120);
    if (!hospitalName || !designation) {
      return { error: "Enter the hospital name and your designation." };
    }
    return { data: { ...base, customerType: "Hospital Admin", hospitalName, designation } };
  }

  const businessName = text("businessName", 200);
  if (!businessName) return { error: "Enter the business name." };
  const quantity = Number(text("quantity", 12));
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
    return { error: "Enter the quantity of devices as a whole number, 1 or more." };
  }
  return { data: { ...base, customerType: "Dealer", businessName, quantity } };
}
