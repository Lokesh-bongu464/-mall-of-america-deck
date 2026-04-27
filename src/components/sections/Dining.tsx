"use client";

import { motion } from "framer-motion";
import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { diningHighlights, diningStats } from "@/lib/data";

const tierColors: Record<string, string> = {
  premium: "border-accent-gold/40 hover:border-accent-gold",
  popular: "border-white/10 hover:border-accent-gold/40",
  casual: "border-white/[0.06] hover:border-white/20",
};

export default function Dining() {
  return (
    <SectionWrapper id="dining">
      <SectionHeading
        title="Dining & Lifestyle"
        subtitle="From Michelin-inspired dining to global street food, Mall of America transforms eating into an experience."
        gold
      />

      {/* Dining Stats */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-20 md:mb-24"
      >
        {diningStats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={fadeInUp}
            className="group text-center p-6 md:p-8 border border-white/[0.06] bg-bg-secondary hover:border-accent-gold/20 transition-all duration-500"
          >
            <div className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-gradient-gold mb-3">
              {stat.value}
            </div>
            <div className="text-text-secondary text-[10px] sm:text-xs uppercase tracking-[0.15em]">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Featured Restaurants Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-20 md:mb-24"
      >
        {diningHighlights.map((restaurant) => (
          <motion.div
            key={restaurant.name}
            variants={fadeInUp}
            className={`group relative p-7 md:p-9 bg-bg-secondary border ${
              tierColors[restaurant.tier]
            } transition-all duration-500 overflow-hidden`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-gold/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4 md:mb-5">
                <span className="text-accent-gold text-[10px] uppercase tracking-[0.15em] font-medium">
                  {restaurant.cuisine}
                </span>
                {restaurant.tier === "premium" && (
                  <span className="text-accent-gold text-xs">★</span>
                )}
              </div>
              <h4 className="font-serif text-lg md:text-xl font-bold text-text-primary mb-3 md:mb-4 group-hover:text-accent-gold transition-colors">
                {restaurant.name}
              </h4>
              <p className="text-text-secondary text-xs md:text-sm leading-relaxed">
                {restaurant.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Lifestyle statement */}
      <motion.div
        variants={fadeInUp}
        className="relative p-10 md:p-14 lg:p-20 bg-bg-secondary border border-accent-gold/10 text-center overflow-hidden"
      >
        <div className="absolute inset-0 animate-shimmer" />
        <div className="relative z-10">
          <p className="text-accent-gold text-[10px] sm:text-xs uppercase tracking-[0.3em] font-medium mb-5">
            The Experience
          </p>
          <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-text-primary mb-4 md:mb-5">
            More Than a Food Court
          </h3>
          <p className="text-text-secondary max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Mall of America&apos;s culinary landscape spans 50+ destinations across every
            price point and cuisine — from quick bites to full-service dining
            experiences that rival standalone restaurants.
          </p>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
