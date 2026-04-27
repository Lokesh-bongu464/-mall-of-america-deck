"use client";

import { motion } from "framer-motion";
import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { eventHighlights, venueSpaces, eventStats } from "@/lib/data";

const typeIcons: Record<string, string> = {
  concert: "🎵",
  activation: "🎯",
  launch: "🚀",
  corporate: "🏢",
  seasonal: "🎄",
  celebrity: "⭐",
};

export default function Events() {
  return (
    <SectionWrapper id="events">
      <SectionHeading
        title="Events & Platform"
        subtitle="Mall of America isn't just a venue — it's a platform. 400+ events per year, 3 million+ event attendees, and an unmatched built-in audience."
        gold
      />

      {/* Event Stats Strip */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-20 md:mb-24"
      >
        {eventStats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={fadeInUp}
            className="group bg-bg-secondary border border-accent-gold/10 hover:border-accent-gold/25 p-6 md:p-9 text-center transition-all duration-500"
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

      {/* Event Types Grid */}
      <div className="mb-20 md:mb-24">
        <motion.div variants={fadeInUp}>
          <div className="flex items-center justify-center gap-4 mb-10 md:mb-12">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-accent-gold/40" />
            <h3 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-accent-gold font-medium">
              Event Capabilities
            </h3>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-accent-gold/40" />
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {eventHighlights.map((event) => (
            <motion.div
              key={event.name}
              variants={fadeInUp}
              className="group relative p-7 md:p-9 bg-bg-secondary border border-white/[0.06] hover:border-accent-gold/20 transition-all duration-500"
            >
              <div className="flex items-center justify-between mb-4 md:mb-5">
                <span className="text-xl md:text-2xl">{typeIcons[event.type]}</span>
                <span className="text-accent-gold text-[10px] md:text-xs font-medium uppercase tracking-wider">
                  {event.capacity}
                </span>
              </div>
              <h4 className="font-serif text-lg md:text-xl font-bold text-text-primary mb-3 md:mb-4 group-hover:text-accent-gold transition-colors">
                {event.name}
              </h4>
              <p className="text-text-secondary text-xs md:text-sm leading-relaxed">
                {event.description}
              </p>
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent-gold group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Venue Spaces */}
      <motion.div variants={fadeInUp}>
        <div className="flex items-center justify-center gap-4 mb-10 md:mb-12">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-accent-gold/40" />
          <h3 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-accent-gold font-medium">
            Premier Venue Spaces
          </h3>
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-accent-gold/40" />
        </div>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6"
      >
        {venueSpaces.map((venue) => (
          <motion.div
            key={venue.name}
            variants={fadeInUp}
            className="group p-7 md:p-9 lg:p-11 border border-white/[0.06] hover:border-accent-gold/30 bg-bg-secondary transition-all duration-500"
          >
            <h4 className="font-serif text-xl md:text-2xl font-bold text-text-primary group-hover:text-accent-gold transition-colors mb-5 md:mb-7">
              {venue.name}
            </h4>

            <div className="grid grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8 pb-6 md:pb-8 border-b border-white/[0.06]">
              <div>
                <div className="text-text-muted text-[9px] md:text-[10px] uppercase tracking-wider mb-1.5">
                  Square Footage
                </div>
                <div className="text-text-primary font-serif text-base md:text-lg font-bold">
                  {venue.sqft} sq ft
                </div>
              </div>
              <div>
                <div className="text-text-muted text-[9px] md:text-[10px] uppercase tracking-wider mb-1.5">
                  Capacity
                </div>
                <div className="text-text-primary font-serif text-base md:text-lg font-bold">
                  {venue.capacity}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 md:gap-2.5">
              {venue.features.map((feature) => (
                <span
                  key={feature}
                  className="text-[9px] md:text-[10px] uppercase tracking-wider text-accent-gold border border-accent-gold/20 px-3 md:px-4 py-1 md:py-1.5"
                >
                  {feature}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
