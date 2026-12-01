"use client";

import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";
import SiteFooter from "@/components/SiteFooter";
import { FAQ_ITEMS } from "@/data/ramPortfolio";

export default function FaqAndFooter() {
  return (
    <>
      <FaqAccordion items={FAQ_ITEMS} />
      <CtaBanner />
      <SiteFooter />
    </>
  );
}
