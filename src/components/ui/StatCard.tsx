"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useEffect } from "react";
import { fadeInUp } from "@/lib/animations";

interface StatCardProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description?: string;
  decimals?: number;
}

function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (v) =>
    decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString()
  );

  useEffect(() => {
    if (isInView) {
      animate(motionValue, value, {
        duration: 2,
        ease: [0.25, 0.46, 0.45, 0.94],
      });
    }
  }, [isInView, value, motionValue]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function StatCard({
  value,
  suffix,
  prefix,
  label,
  description,
  decimals,
}: StatCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      className="group relative p-6 sm:p-7 md:p-8 bg-bg-secondary/80 border border-white/[0.06] hover:border-accent-gold/20 transition-all duration-700 overflow-hidden"
    >
      {/* Top gold accent — expands on hover */}
      <div className="absolute top-0 left-0 w-10 h-[1px] bg-accent-gold/60 transition-all duration-700 group-hover:w-full group-hover:bg-accent-gold" />

      {/* Subtle gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-gold/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="relative">
        <div className="text-3xl sm:text-4xl md:text-[2.75rem] font-serif font-bold text-gradient-gold mb-3 leading-none">
          <AnimatedCounter
            value={value}
            suffix={suffix}
            prefix={prefix}
            decimals={decimals}
          />
        </div>
        <div className="text-text-primary/90 font-medium text-[10px] sm:text-xs uppercase tracking-[0.15em] mb-2">
          {label}
        </div>
        {description && (
          <p className="text-text-muted text-[11px] sm:text-xs leading-relaxed">{description}</p>
        )}
      </div>
    </motion.div>
  );
}
