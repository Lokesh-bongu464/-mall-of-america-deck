"use client";

import dynamic from "next/dynamic";
import Navigation from "@/components/ui/Navigation";

const Hero = dynamic(() => import("@/components/sections/Hero"));
const WhyMOA = dynamic(() => import("@/components/sections/WhyMOA"));
const Retail = dynamic(() => import("@/components/sections/Retail"));
const Dining = dynamic(() => import("@/components/sections/Dining"));
const Attractions = dynamic(() => import("@/components/sections/Attractions"));
const Events = dynamic(() => import("@/components/sections/Events"));
const ContactCTA = dynamic(() => import("@/components/sections/ContactCTA"));

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <WhyMOA />
        <Retail />
        <Dining />
        <Attractions />
        <Events />
        <ContactCTA />
      </main>
    </>
  );
}
