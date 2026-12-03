import type { Metadata } from "next";
import { PageHero } from "@/components/blocks";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Refund policy", description: "When and how VeilWish refunds gifts, cash gifts and plans." };

export default function RefundsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Refund policy" intro="When you can get your money back, and how." />
      <section className="mx-auto max-w-3xl px-4 pb-24">
        <LegalPage slug="refunds" />
      </section>
    </>
  );
}
