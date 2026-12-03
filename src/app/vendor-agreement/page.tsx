import type { Metadata } from "next";
import { PageHero } from "@/components/blocks";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Vendor agreement", description: "The agreement for stores selling on VeilWish." };

export default function VendorAgreementPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Vendor agreement" intro="What stores agree to when they sell on VeilWish." />
      <section className="mx-auto max-w-3xl px-4 pb-24">
        <LegalPage slug="vendor-agreement" />
      </section>
    </>
  );
}
