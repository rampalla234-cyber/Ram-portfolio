import type { Metadata } from "next";
import HeaderNav from "@/components/HeaderNav";
import ResumeView from "@/components/ResumeView";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Resume / Experience | Ram Palla — Digital Marketing Executive",
  description:
    "Curriculum Vitae of Ram Palla: 5+ years of experience across ProjectTree Infotech, Pursuit Industries, Earmarrk, Prelax Infotech, and ForeFront Infotech, MCA & BCA.",
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  return (
    <>
      <HeaderNav />
      <main id="top">
        <ResumeView />
        <div className="print-hide">
          <SiteFooter />
        </div>
      </main>
    </>
  );
}
