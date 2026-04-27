"use client";

import { motion } from "framer-motion";
import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import DotCard from "@/components/ui/DotCard";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from "@/lib/animations";
import { demographics } from "@/lib/data";

const dotCardStats = [
  { target: 42000000, displayValue: "42M+", label: "Annual Visitors", description: "More than the Grand Canyon, Graceland & Disneyland combined" },
  { target: 5600000, displayValue: "5.6M", label: "Total Space", description: "Square feet of retail, dining & entertainment" },
  { target: 520, displayValue: "520+", label: "Retail Destinations", description: "From luxury flagships to emerging brands" },
  { target: 2200000000, displayValue: "$2.2B", label: "Annual Economic Impact", description: "Powering Minnesota's economy" },
];

function DemographicBar({ label, percentage, delay = 0 }: { label: string; percentage: number; delay?: number }) {
  return (
    <div className="group flex items-center gap-4 py-2.5">
      <span className="text-text-secondary text-xs sm:text-sm w-[140px] shrink-0 group-hover:text-text-primary transition-colors duration-300">
        {label}
      </span>
      <div className="flex-1 h-[3px] bg-white/[0.04] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: delay * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, #A68A3E, #C9A84C, #E8D48B)" }}
        />
      </div>
      <span className="text-accent-gold font-medium text-xs sm:text-sm w-[42px] text-right tabular-nums">
        {percentage}%
      </span>
    </div>
  );
}

function MiniStat({ value, label }: { value: string; label: string }) {
  return (
    <motion.div
      variants={fadeInUp}
      className="group text-center p-6 md:p-7 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-accent-gold/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative">
        <div className="text-2xl md:text-3xl font-serif font-bold text-accent-gold mb-2">{value}</div>
        <div className="text-[9px] md:text-[10px] text-text-muted uppercase tracking-[0.15em] leading-tight">{label}</div>
      </div>
    </motion.div>
  );
}

export default function WhyMOA() {
  return (
    <SectionWrapper id="why-moa">
      <SectionHeading
        title="Why Mall of America"
        subtitle="More than a mall — a global destination that draws more visitors than the Grand Canyon, Graceland, and Disneyland combined."
        gold
      />

      {/* Key Stats — DotCards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-24 md:mb-32">
        {dotCardStats.map((stat) => (
          <DotCard
            key={stat.label}
            target={stat.target}
            displayValue={stat.displayValue}
            label={stat.label}
            description={stat.description}
          />
        ))}
      </div>

      {/* Two Column: Location + Demographics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* LEFT — Location */}
        <motion.div
          variants={fadeInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-[1px] bg-accent-gold" />
            <span className="text-accent-gold text-[10px] sm:text-xs uppercase tracking-[0.2em] font-medium">
              Location &amp; Access
            </span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-text-primary mb-6 leading-tight">
            The Crossroads<br />
            <span className="text-gradient-gold">of America</span>
          </h3>

          <p className="text-text-secondary leading-relaxed text-sm md:text-base mb-10 max-w-lg">
            Strategically located in Bloomington, Minnesota — at the intersection of
            I-494 and MN-77, adjacent to Minneapolis-St. Paul International Airport.
            Accessible to 27 million people within a 150-mile radius and connected by
            the Metro Blue Line light rail.
          </p>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 border border-white/[0.06] divide-x divide-y divide-white/[0.06] bg-bg-secondary"
          >
            <MiniStat value="27M" label="People within 150mi" />
            <MiniStat value="40%" label="Visitors are tourists" />
            <MiniStat value="3+ hrs" label="Average visit duration" />
            <MiniStat value="#1" label="Tourism destination in MN" />
          </motion.div>
        </motion.div>

        {/* RIGHT — Demographics */}
        <motion.div
          variants={fadeInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-[1px] bg-accent-gold" />
            <span className="text-accent-gold text-[10px] sm:text-xs uppercase tracking-[0.2em] font-medium">
              Visitor Profile
            </span>
          </div>

          <div className="mb-10">
            <h4 className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-text-muted font-medium mb-5">
              Age Distribution
            </h4>
            <div className="space-y-1">
              {demographics.visitorAge.map((d, i) => (
                <DemographicBar key={d.range} label={d.range} percentage={d.percentage} delay={i} />
              ))}
            </div>
          </div>

          <div className="mb-10">
            <h4 className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-text-muted font-medium mb-5">
              Household Income
            </h4>
            <div className="space-y-1">
              {demographics.householdIncome.map((d, i) => (
                <DemographicBar key={d.range} label={d.range} percentage={d.percentage} delay={i} />
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-text-muted font-medium mb-5">
              Visitor Origin
            </h4>
            <div className="space-y-1">
              {demographics.visitorOrigin.map((d, i) => (
                <DemographicBar key={d.source} label={d.source} percentage={d.percentage} delay={i} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom quote */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-24 md:mt-32 relative"
      >
        <div className="text-center py-10 md:py-14 border-t border-b border-white/[0.06]">
          <p className="text-text-secondary text-sm md:text-base lg:text-lg italic font-serif max-w-2xl mx-auto leading-relaxed">
            &ldquo;{demographics.tourismFact}&rdquo;
          </p>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
