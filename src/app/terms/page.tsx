import type { Metadata } from "next";
import { PageHero } from "@/components/blocks";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Terms of use", description: "The terms for using VeilWish." };

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of use" intro="What you agree to when you use VeilWish." />
      <section className="mx-auto max-w-3xl px-4 pb-24">
        <LegalPage slug="terms" />
      </section>
    </>
  );
}
