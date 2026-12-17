"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "مشاهده همه",
  children,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-4 flex flex-wrap items-end justify-between gap-4 md:mb-6"
    >
      <div>
        {eyebrow && (
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {eyebrow}
          </span>
        )}
        <h2 className="text-xl font-extrabold tracking-tight md:text-2xl">{title}</h2>
        {description && (
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        {children}
        {href && (
          <Link
            href={href}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent focus-ring rounded-lg"
          >
            {linkLabel}
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        )}
      </div>
    </motion.div>
  );
}
