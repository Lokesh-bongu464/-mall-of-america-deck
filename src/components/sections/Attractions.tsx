"use client";

import { motion } from "framer-motion";
import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { attractions } from "@/lib/data";

const gradients: Record<string, string> = {
  "from-orange-500 to-yellow-400": "from-orange-500 to-yellow-400",
  "from-blue-500 to-cyan-400": "from-blue-500 to-cyan-400",
  "from-emerald-500 to-teal-400": "from-emerald-500 to-teal-400",
  "from-red-500 to-pink-400": "from-red-500 to-pink-400",
};

export default function Attractions() {
  return (
    <SectionWrapper id="attractions" dark>
      <SectionHeading
        title="Attractions & Entertainment"
        subtitle="This is what separates Mall of America from every other property on Earth. A world-class entertainment complex that drives millions of visits on its own."
      />

      {/* Attractions List */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-8 md:space-y-10"
      >
        {attractions.map((attraction, index) => (
          <motion.div
            key={attraction.id}
            variants={fadeInUp}
            className="group relative overflow-hidden border border-white/[0.06] hover:border-white/10 transition-all duration-700"
          >
            {/* Gradient accent line */}
            <div
              className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${gradients[attraction.gradient]} opacity-60 group-hover:opacity-100 transition-opacity`}
            />

            <div
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
            >
              {/* Visual side */}
              <div className="lg:w-2/5 relative min-h-[220px] sm:min-h-[280px] lg:min-h-[380px] overflow-hidden bg-bg-primary">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradients[attraction.gradient]} opacity-10 group-hover:opacity-20 transition-opacity duration-700`}
                />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="text-center">
                    <div
                      className={`text-4xl sm:text-5xl md:text-6xl font-serif font-bold bg-gradient-to-r ${gradients[attraction.gradient]} bg-clip-text text-transparent mb-4`}
                    >
                      {attraction.name.split(" ")[0]}
                    </div>
                    <div className="text-text-secondary text-[10px] sm:text-xs uppercase tracking-[0.2em] max-w-[200px] mx-auto leading-relaxed">
                      {attraction.tagline}
                    </div>
                  </div>
                </div>
              </div>

              {/* Content side */}
              <div className="lg:w-3/5 p-8 sm:p-10 md:p-12 lg:p-14 flex flex-col justify-center bg-bg-secondary">
                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-text-primary mb-3">
                  {attraction.name}
                </h3>
                <p
                  className={`text-[10px] sm:text-xs uppercase tracking-[0.2em] font-medium mb-5 md:mb-7 bg-gradient-to-r ${gradients[attraction.gradient]} bg-clip-text text-transparent`}
                >
                  {attraction.tagline}
                </p>
                <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-8 md:mb-10">
                  {attraction.description}
                </p>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-6 md:gap-8 pt-6 border-t border-white/[0.06]">
                  {attraction.stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-text-primary mb-1.5">
                        {stat.value}
                      </div>
                      <div className="text-text-muted text-[9px] sm:text-[10px] uppercase tracking-wider leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom differentiator statement */}
      <motion.div variants={fadeInUp} className="mt-20 md:mt-28 text-center">
        <div className="inline-block border border-accent-gold/20 p-8 sm:p-10 md:p-14 max-w-3xl">
          <p className="text-accent-gold text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-4">
            The Differentiator
          </p>
          <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-text-primary leading-snug">
            No other retail property on Earth offers this level of integrated entertainment.
          </h3>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
