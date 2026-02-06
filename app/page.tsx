"use client";

import { useEffect } from "react";
import Hero from "@/components/Hero";
import ValueProps from "@/components/ValueProps";
import RiskSplit from "@/components/RiskSplit";
import TrustSplitVideo from "@/components/TrustSplitVideo";
import Testimonials from "@/components/Testimonials";
import ProcessSteps from "@/components/ProcessSteps";
import FAQ from "@/components/FAQ";
import ResourcesCarousel from "@/components/ResourcesCarousel";
import FinalCTA from "@/components/FinalCTA";
import { trackEvent } from "@/lib/analytics";

export default function HomePage() {
  useEffect(() => {
    trackEvent("view_homepage");
  }, []);

  return (
    <>
      <Hero />
      <ValueProps />
      <RiskSplit />
      <TrustSplitVideo />
      <Testimonials />
      <ProcessSteps />
      <FAQ />
      <ResourcesCarousel />
      <FinalCTA />
    </>
  );
}
