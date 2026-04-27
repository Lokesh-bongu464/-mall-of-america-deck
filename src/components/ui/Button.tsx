"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  onClick,
  className = "",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium tracking-wide transition-all duration-300 rounded-none uppercase cursor-pointer";

  const variants = {
    primary:
      "bg-accent-gold text-bg-primary hover:bg-accent-gold-light border border-accent-gold hover:border-accent-gold-light",
    secondary:
      "bg-transparent text-accent-gold border border-accent-gold hover:bg-accent-gold hover:text-bg-primary",
    ghost:
      "bg-transparent text-text-primary border border-white/20 hover:border-accent-gold hover:text-accent-gold",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-xs",
    md: "px-8 py-3.5 text-sm",
    lg: "px-10 py-4 text-base",
  };

  const combinedClass = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  const isAnchor = href?.startsWith("#");
  const isMailto = href?.startsWith("mailto");

  const linkProps = href
    ? {
        href,
        ...(isAnchor || isMailto ? {} : { target: "_blank", rel: "noopener noreferrer" }),
      }
    : {};

  if (href) {
    return (
      <motion.a
        {...linkProps}
        className={combinedClass}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={combinedClass}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
}
