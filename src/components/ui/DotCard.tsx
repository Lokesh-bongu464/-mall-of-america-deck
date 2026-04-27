"use client";

import React, { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";

interface DotCardProps {
  target: number;
  duration?: number;
  displayValue: string;
  label: string;
  description?: string;
}

export default function DotCard({
  target,
  duration = 2000,
  displayValue,
  label,
  description,
}: DotCardProps) {
  const [display, setDisplay] = useState(displayValue);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!isInView || hasStarted) return;
    setHasStarted(true);

    let start = 0;
    const end = target;
    const increment = Math.ceil(end / (duration / 50));

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
        setDisplay(displayValue);
        return;
      }

      if (displayValue.includes("M") && displayValue.includes("$")) {
        setDisplay(`$${(start / 1000000).toFixed(1)}M`);
      } else if (displayValue.includes("B")) {
        setDisplay(`$${(start / 1000000000).toFixed(1)}B`);
      } else if (displayValue.includes("M")) {
        setDisplay(`${(start / 1000000).toFixed(1)}M+`);
      } else if (displayValue.includes("+")) {
        setDisplay(`${start}+`);
      } else {
        setDisplay(start.toLocaleString());
      }
    }, 50);

    return () => clearInterval(timer);
  }, [isInView, target, duration, displayValue, hasStarted]);

  return (
    <div ref={ref} className="dot-card-outer">
      <div className="dot-card-dot" />
      <div className="dot-card-inner">
        {/* Ray effect — wrapped to contain overflow */}
        <div className="dot-card-ray-clip">
          <div className="dot-card-ray" />
        </div>
        {/* Content */}
        <div className="dot-card-text">{display}</div>
        <div className="dot-card-label">{label}</div>
        {description && (
          <div className="dot-card-desc">{description}</div>
        )}
        {/* Animated border lines */}
        <div className="dot-card-line dot-card-line-top" />
        <div className="dot-card-line dot-card-line-left" />
        <div className="dot-card-line dot-card-line-bottom" />
        <div className="dot-card-line dot-card-line-right" />
      </div>
    </div>
  );
}
