"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Button from "@/components/ui/Button";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ctaPaths } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  building: (
    <svg className="w-9 h-9 md:w-11 md:h-11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  handshake: (
    <svg className="w-9 h-9 md:w-11 md:h-11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5M12 3.75v16.5" />
    </svg>
  ),
  calendar: (
    <svg className="w-9 h-9 md:w-11 md:h-11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
    </svg>
  ),
};

export default function ContactCTA() {
  return (
    <SectionWrapper id="contact">
      {/* Section header */}
      <motion.div variants={fadeInUp} className="text-center mb-16 md:mb-20 lg:mb-24">
        <p className="text-accent-gold text-[10px] sm:text-xs uppercase tracking-[0.3em] font-medium mb-5">
          Ready to Be Part of Something Extraordinary?
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary mb-6">
          Let&apos;s Build Together
        </h2>
        <p className="text-text-secondary text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Whether you&apos;re looking to open a flagship store, activate your brand, or host
          an unforgettable event — Mall of America is your stage.
        </p>
        <motion.div
          variants={{
            hidden: { scaleX: 0 },
            visible: { scaleX: 1, transition: { duration: 0.8, delay: 0.3 } },
          }}
          className="mt-8 h-[1px] bg-gradient-to-r from-transparent via-accent-gold to-transparent mx-auto max-w-[200px]"
        />
      </motion.div>

      {/* CTA Cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-20 md:mb-28"
      >
        {ctaPaths.map((path) => (
          <motion.div
            key={path.id}
            variants={fadeInUp}
            className="group relative p-9 md:p-11 lg:p-14 bg-bg-secondary border border-white/[0.06] hover:border-accent-gold/30 transition-all duration-500 text-center flex flex-col items-center"
          >
            {/* Top accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-accent-gold group-hover:w-full transition-all duration-700" />

            <div className="text-accent-gold mb-6 md:mb-8 group-hover:scale-110 transition-transform duration-300">
              {iconMap[path.icon]}
            </div>

            <h3 className="font-serif text-xl md:text-2xl font-bold text-text-primary mb-4 md:mb-5 group-hover:text-accent-gold transition-colors">
              {path.title}
            </h3>

            <p className="text-text-secondary text-xs md:text-sm leading-relaxed mb-8 md:mb-10 flex-1">
              {path.description}
            </p>

            <Button href={path.href} variant="secondary" size="md">
              {path.cta}
            </Button>
          </motion.div>
        ))}
      </motion.div>

      {/* Final closing statement */}
      <motion.div
        variants={fadeInUp}
        className="text-center pt-12 md:pt-16 border-t border-white/[0.06]"
      >
        <p className="font-serif text-xl sm:text-2xl md:text-3xl text-text-primary font-bold mb-4 md:mb-5">
          Mall of America
        </p>
        <p className="text-text-muted text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.15em] mb-8 md:mb-10">
          Bloomington, Minnesota &bull; Since 1992 &bull; 5.6M sq ft &bull; 42M+ Annual Visitors
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-text-muted text-[10px] md:text-xs">
          <span>&copy; {new Date().getFullYear()} Mall of America</span>
          <span className="hidden sm:inline h-3 w-px bg-white/10" />
          <span>Interactive Sales Experience</span>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
