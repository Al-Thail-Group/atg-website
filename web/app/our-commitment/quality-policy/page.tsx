import type { Metadata } from "next";
import { CommitmentPage } from "@/components/commitment-page";
import { QUALITY } from "@/lib/commitment";

export const metadata: Metadata = {
  title: "Quality Policy — ISO 9001:2015 | Al Thail Group Oman",
  description:
    "Al Thail Group's quality policy: ISO 9001:2015 and the seven quality management principles, from customer focus to relationship management.",
};

export default function QualityPolicyPage() {
  return <CommitmentPage content={QUALITY} />;
}
