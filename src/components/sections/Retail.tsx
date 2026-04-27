"use client";

import { motion } from "framer-motion";
import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import { fadeInUp, staggerContainerFast } from "@/lib/animations";
import { anchorTenants, retailCategories } from "@/lib/data";

const categoryIcons: Record<string, string> = {
  fashion: "👗",
  luxury: "💎",
  tech: "📱",
  beauty: "✨",
  sports: "🏃",
  home: "🏠",
  specialty: "🎯",
};

export default function Retail() {
  return (
    <SectionWrapper id="retail" dark>
      <SectionHeading
        title="World-Class Retail"
        subtitle="520+ destinations spanning luxury flagships, global brands, emerging labels, and everything in between."
      />

      {/* Category Cards */}
      <motion.div
        variants={staggerContainerFast}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 mb-20 md:mb-24"
      >
        {retailCategories.map((cat) => (
          <motion.div
            key={cat.name}
            variants={fadeInUp}
            className="group relative p-6 md:p-8 bg-bg-primary/80 border border-white/[0.06] hover:border-accent-gold/30 transition-all duration-500 cursor-default"
          >
            <div className="text-2xl md:text-3xl mb-3 md:mb-4">{categoryIcons[cat.icon] || "🏪"}</div>
            <div className="text-text-primary font-medium text-xs md:text-sm mb-2">{cat.name}</div>
            <div className="text-accent-gold font-serif text-2xl md:text-3xl font-bold">{cat.count}+</div>
            <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent-gold group-hover:w-full transition-all duration-700" />
          </motion.div>
        ))}
      </motion.div>

      {/* Anchor Tenants */}
      <motion.div variants={fadeInUp}>
        <div className="flex items-center justify-center gap-4 mb-10 md:mb-12">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-accent-gold/40" />
          <h3 className="text-xs sm:text-sm uppercase tracking-[0.2em] text-accent-gold font-medium">
            Featured Tenants
          </h3>
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-accent-gold/40" />
        </div>
        <motion.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 md:gap-4"
        >
          {anchorTenants.map((tenant) => (
            <motion.div
              key={tenant.name}
              variants={fadeInUp}
              className="group flex flex-col items-center justify-center p-4 md:p-5 bg-bg-primary/50 border border-white/[0.06] hover:border-accent-gold/20 transition-all duration-300 min-h-[80px]"
            >
              <div className="text-text-primary text-xs md:text-sm font-medium text-center group-hover:text-accent-gold transition-colors leading-tight">
                {tenant.name}
              </div>
              <div className="text-text-muted text-[9px] md:text-[10px] uppercase tracking-wider mt-1.5">
                {tenant.category}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Growth metrics strip */}
      <motion.div
        variants={fadeInUp}
        className="mt-20 md:mt-24 border border-white/[0.06]"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06]">
          {[
            { label: "Occupancy Rate", value: "95%+", detail: "Consistently above national average" },
            { label: "New Tenants Annually", value: "30+", detail: "Continuous fresh energy and offerings" },
            { label: "Average Sales PSF", value: "$800+", detail: "Premium performance across categories" },
          ].map((metric) => (
            <div key={metric.label} className="p-8 md:p-10 text-center">
              <div className="text-2xl md:text-3xl font-serif font-bold text-gradient-gold mb-3">
                {metric.value}
              </div>
              <div className="text-text-primary text-[10px] md:text-xs font-medium uppercase tracking-[0.15em] mb-2">
                {metric.label}
              </div>
              <div className="text-text-muted text-xs leading-relaxed">{metric.detail}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
