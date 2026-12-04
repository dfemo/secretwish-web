import type { Metadata } from "next";
import { Briefcase, ChevronRight, Gift, KeyRound, ListChecks, PackageCheck, Sparkles, Store } from "lucide-react";
import { Accent, CtaBand, SecondaryLink, Section } from "@/components/blocks";

export const metadata: Metadata = { title: "Services", description: "Wishlists, secret surprise packages, surprise requests, corporate gifting and discreet delivery." };

const services = [
  { icon: ListChecks, title: "Shareable wishlists", body: "Create lists for birthdays, weddings, new homes or just because. Share privately by link; friends gift without seeing your address, and gifted items are marked so nobody doubles up.", points: ["Private, link-only or public", "Priorities, notes, quantities and groups", "Rotate a share link any time"] },
  { icon: Gift, title: "Secret surprise packages", body: "Choose a gift from an approved vendor and send it anonymously. Add a card message, a delivery date and decide whether to reveal yourself after it arrives.", points: ["Anonymous by default", "Price hidden from the recipient", "Discreet outer packaging"] },
  { icon: Sparkles, title: "Surprise requests with a budget", body: "Not sure what to buy? Describe the person and the moment, set a minimum and maximum budget, and approved vendors send you ideas within it.", points: ["Quotes compared side by side", "Out-of-range quotes clearly flagged", "Check out the quote you love"] },
  { icon: Briefcase, title: "Corporate & team gifting", body: "Thank clients, welcome new starters or celebrate milestones. Use one account to send many discreet gifts, with a single place to track them all.", points: ["Multiple recipients", "Card messages per gift", "Talk to us for volume needs"] },
  { icon: PackageCheck, title: "Discreet delivery & tracking", body: "Vendors pack without prices on the slip and dispatch with tracked couriers. Senders follow every step; recipients only learn something is on its way.", points: ["Standard, express and same-day options", "Tracking references on every order", "Discreet notifications"] },
  { icon: KeyRound, title: "Secret-code verification", body: "Each gift carries a single-use code. When the recipient enters it, delivery is confirmed — protecting senders and making sure vendors are paid for real deliveries.", points: ["Single-use and time-limited", "Locks after repeated wrong attempts", "Support on hand if a code is lost"] },
];

const dash = "border-dashed border-[#cfcbe0]";

/** One service on the timeline. On wide screens the circle and the words swap sides each time; on phones the circles line up on the left. */
function Service({ s, index }: { s: (typeof services)[number]; index: number }) {
  const right = index % 2 === 1;
  const first = index === 0, last = index === services.length - 1;
  return (
    <li className="relative grid grid-cols-[72px_1fr] items-center gap-x-5 py-5 md:grid-cols-2 md:gap-x-0 md:py-3">
      {/* The dashed line down the page, from the first dot to the last */}
      <span aria-hidden className={`absolute left-9 -translate-x-1/2 border-l-2 md:left-1/2 ${dash} ${first ? "top-1/2" : "top-0"} ${last ? "bottom-1/2" : "bottom-0"}`} />
      <span aria-hidden className="absolute top-1/2 left-1/2 z-10 hidden size-4 -translate-1/2 rounded-full bg-[#dcd8e9] md:block" />

      <div aria-hidden className={`relative flex items-center md:h-[184px] ${right ? "md:order-2 md:flex-row-reverse md:justify-end" : "md:justify-end"}`}>
        <span className="hidden px-4 text-[104px] leading-none font-bold text-[#efeef4] select-none lg:block">{String(index + 1).padStart(2, "0")}</span>
        <span className="grid size-[72px] shrink-0 place-items-center rounded-full border border-[#e9e7f1] bg-[#fbfafc] md:size-[172px]">
          <span className="grid size-[64px] place-items-center rounded-full border border-[#d5cdf3] md:size-[146px]">
            <span className="grid size-[56px] place-items-center rounded-full border-[3px] border-[#7f5ce0] bg-[#4e3d7a] text-white shadow-[inset_0_0_10px_rgb(0_0_0/0.25)] md:size-[128px] md:border-[6px]">
              <s.icon className="size-6 md:size-14" strokeWidth={1.5} />
            </span>
          </span>
        </span>
        <span className={`hidden w-12 border-t-2 md:block lg:w-28 ${dash}`} />
      </div>

      <div className={right ? "md:order-1 md:pr-14" : "md:pl-14"}>
        <h2 className="text-[16px] leading-snug font-bold text-[#4e3289] uppercase">{s.title}</h2>
        <p className="mt-2 max-w-sm text-[12px] leading-[1.6] font-semibold text-ink-500">{s.body}</p>
        <details className="group mt-3">
          <summary className="inline-flex cursor-pointer list-none items-center gap-0.5 text-[11px] font-bold tracking-[0.16em] text-[#4e3289] uppercase hover:text-[#7f5ce0] [&::-webkit-details-marker]:hidden">
            Learn more<span className="sr-only"> about {s.title}</span> <ChevronRight className="size-3 transition-transform group-open:rotate-90" aria-hidden />
          </summary>
          <ul className="mt-2 space-y-1 text-[12px] font-semibold text-ink-700">
            {s.points.map((p) => (
              <li key={p} className="flex gap-2"><span className="text-[#7f5ce0]" aria-hidden>✓</span>{p}</li>
            ))}
          </ul>
        </details>
      </div>
    </li>
  );
}

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl overflow-hidden px-4 pt-28 pb-16 md:pt-32">
        <div className="relative text-center">
          <span aria-hidden className="pointer-events-none absolute inset-x-0 -top-8 text-[52px] leading-none font-bold tracking-wide text-[#f0eff5] uppercase select-none md:-top-11 md:text-[76px]">Services</span>
          <h1 className="relative inline-block pb-3 text-[28px] leading-none text-ink-700 uppercase md:text-[32px]">
            <span className="font-light">Our</span> <b className="font-bold text-[#4e3289]">Services</b>
            <span aria-hidden className="absolute bottom-0 left-1/2 h-0.5 w-20 -translate-x-1/2 bg-[#7f5ce0]" />
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[12px] leading-[1.6] font-semibold text-ink-500">
            From a carefully curated wishlist to a fully secret surprise, VeilWish handles the details: discovery, payment, discreet delivery, verification and support.
          </p>
        </div>
        <ol className="mt-10 md:mt-12">
          {services.map((s, i) => <Service key={s.title} s={s} index={i} />)}
        </ol>
      </section>
      <Section eyebrow="Categories" title={<>Gifts for <Accent>every moment</Accent></>} className="!pt-0">
        <ul className="flex flex-wrap justify-center gap-3">
          {[["💐", "Flowers & bouquets"], ["🎂", "Cakes & treats"], ["🧺", "Hampers"], ["👗", "Fashion"], ["🌸", "Beauty & fragrance"], ["🎧", "Tech & gadgets"], ["💍", "Jewellery"], ["🕯️", "Home & living"], ["📚", "Books & stationery"], ["🎟️", "Experiences"]].map(([e, n]) => (
            <li key={n} className="inline-flex items-center gap-2 rounded-2xl border border-ink-200 bg-white px-5 py-3 text-sm font-semibold text-ink-700"><span className="text-xl" aria-hidden>{e}</span>{n}</li>
          ))}
        </ul>
        <p className="mt-10 text-center"><SecondaryLink href="/marketplace"><Store className="size-4" aria-hidden /> Browse the marketplace</SecondaryLink></p>
      </Section>
      <CtaBand />
    </>
  );
}
