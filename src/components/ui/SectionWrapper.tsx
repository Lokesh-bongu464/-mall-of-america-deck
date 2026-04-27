"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

interface SectionWrapperProps {
  children: ReactNode;
  id: string;
  className?: string;
  dark?: boolean;
  noPadding?: boolean;
}

export default function SectionWrapper({
  children,
  id,
  className = "",
  dark = false,
  noPadding = false,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`relative flex justify-center ${
        noPadding ? "" : "py-24 md:py-32 lg:py-40"
      } ${dark ? "bg-bg-secondary" : "bg-bg-primary"} ${className}`}
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        style={{ maxWidth: "1100px", width: "88%", marginLeft: "auto", marginRight: "auto" }}
      >
        {children}
      </motion.div>
    </section>
  );
}

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  gold = false,
}: {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  gold?: boolean;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      className={`mb-16 md:mb-20 lg:mb-24 ${align === "center" ? "text-center" : "text-left"}`}
    >
      <p className="text-accent-gold text-[10px] sm:text-xs uppercase tracking-[0.3em] font-medium mb-4 md:mb-5">
        {gold ? "Featured" : "Explore"}
      </p>
      <h2
        className={`font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 ${
          gold ? "text-gradient-gold" : "text-text-primary"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-text-secondary text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl ${
          align === "center" ? "mx-auto" : ""
        }`}>
          {subtitle}
        </p>
      )}
      <motion.div
        variants={{
          hidden: { scaleX: 0 },
          visible: { scaleX: 1, transition: { duration: 0.8, delay: 0.3 } },
        }}
        className={`mt-8 h-[1px] bg-gradient-to-r from-transparent via-accent-gold to-transparent ${
          align === "center" ? "mx-auto" : ""
        } max-w-[200px]`}
      />
    </motion.div>
  );
}
