import type { Metadata } from "next";
import HeaderNav from "@/components/HeaderNav";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import ResourcesView from "@/components/ResourcesView";
import CtaBanner from "@/components/CtaBanner";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Resources | Ram Palla — Free SEO, AEO, ASO & Paid Growth Checklists",
  description:
    "Interactive CPI & Target ROAS estimator plus free Technical SEO, Gaming ASO, and Meta Click-to-WhatsApp checklists used by Ram Palla.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <HeaderNav />
      <main id="top">
        <section className="inner-hero">
          <div className="container">
            <PageBreadcrumbs items={[{ label: "Resources" }]} />
            <div className="eyebrow">
              <span>RESOURCES · FREE TOOLS &amp; CHECKLISTS</span>
            </div>
            <h1 className="inner-hero__title">
              Frameworks I use,{" "}
              <em className="serif-accent">free for you.</em>
            </h1>
            <p className="inner-hero__sub">
              No sign-up needed — interactive CPI &amp; ROAS estimator plus
              copyable checklists for Technical SEO, ASO, Google App Ads, and
              Meta Click-to-WhatsApp funnels.
            </p>
          </div>
        </section>

        <ResourcesView />
        <CtaBanner />
        <SiteFooter />
      </main>
    </>
  );
}
