import type { Metadata } from "next";
import HeaderNav from "@/components/HeaderNav";
import ContactView from "@/components/ContactView";
import FaqAccordion from "@/components/FaqAccordion";
import SiteFooter from "@/components/SiteFooter";
import { FAQ_ITEMS } from "@/data/ramPortfolio";

export const metadata: Metadata = {
  title: "Contact | Ram Palla — Let's Talk SEO, AEO, ASO & Paid Growth",
  description:
    "Contact Ram Palla via WhatsApp (9724482836), phone, email (rampalla234@gmail.com), or inquiry form for SEO, AEO/GEO/LLMO, ASO, Google Ads, and Meta Ads.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <HeaderNav />
      <main id="top">
        <ContactView />
        <FaqAccordion
          eyebrow="BEFORE YOU MESSAGE"
          title="Good to"
          accent="know."
          items={FAQ_ITEMS.slice(0, 3)}
        />
        <SiteFooter />
      </main>
    </>
  );
}
