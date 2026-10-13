import type { Metadata } from "next";
import { CommitmentPage } from "@/components/commitment-page";
import { HSE } from "@/lib/commitment";

export const metadata: Metadata = {
  title: "Health, Safety & Environment (HSE) — Al Thail Group Oman",
  description:
    "Al Thail Group's HSE policy: zero-accident target, risk assessments, compliance with Omani regulations and OSHA requirements, and responsible waste handling.",
};

export default function HsePage() {
  return <CommitmentPage content={HSE} />;
}
