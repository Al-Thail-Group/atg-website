import type { Metadata } from "next";
import { CommitmentPage } from "@/components/commitment-page";
import { QUALITY } from "@/lib/commitment";

export const metadata: Metadata = {
  title: "ISO 9001 Certified Recycling Company in Oman — Quality Policy | Al Thail Group",
  description:
    "Al Thail Group is an ISO 9001:2015 certified recycling company in Oman. Our quality policy: ISO 9001:2015 and the seven quality management principles, from customer focus to relationship management.",
};

export default function QualityPolicyPage() {
  return <CommitmentPage content={QUALITY} />;
}
