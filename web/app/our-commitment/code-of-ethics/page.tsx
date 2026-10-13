import type { Metadata } from "next";
import { CommitmentPage } from "@/components/commitment-page";
import { ETHICS } from "@/lib/commitment";

export const metadata: Metadata = {
  title: "Code of Ethics & Conduct — Al Thail Group Oman",
  description:
    "The Al Thail code of ethics and conduct: integrity, respect for people, honesty with customers and contribution to Oman's national and social development.",
};

export default function CodeOfEthicsPage() {
  return <CommitmentPage content={ETHICS} />;
}
