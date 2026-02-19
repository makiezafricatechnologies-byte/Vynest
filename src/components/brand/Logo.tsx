"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "light" | "dark" | "colored";
}

export function Logo({ className, size = "md", variant = "colored" }: LogoProps) {
  const sizeMap = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-20 h-20",
  };

  const variantMap = {
    light: "text-white",
    dark: "text-slate-900",
    colored: "text-primary",
  };

  return (
    <div className={cn("relative flex items-center justify-center shrink-0", sizeMap[size], className)}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("w-full h-full", variantMap[variant])}
      >
        {/* Geometric Shield/Node V Shape */}
        <path
          d="M20 25L50 85L80 25"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner Synchronizing Node */}
        <circle cx="50" cy="45" r="10" fill="currentColor" className="animate-pulse" />
        {/* Corner Accents for "Shield" feel */}
        <path
          d="M15 15L35 15"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          className="opacity-40"
        />
        <path
          d="M65 15L85 15"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          className="opacity-40"
        />
      </svg>
    </div>
  );
}
