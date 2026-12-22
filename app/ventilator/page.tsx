import type { Metadata } from "next";
import VentilatorStage from "@/components/VentilatorStage";

export const metadata: Metadata = {
  title: "AGVAC PRO",
  description:
    "A separate homepage for the AGVAC PRO turbine ICU ventilator: adult, paediatric, and neonatal care, with a 24-inch display and a lifetime turbine.",
};

export default function VentilatorPage() {
  return <VentilatorStage />;
}
