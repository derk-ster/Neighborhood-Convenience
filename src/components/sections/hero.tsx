"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { STORE } from "@/lib/site";

export function Hero() {
  return (
    <header className="relative overflow-hidden rounded-b-3xl bg-[#171717] text-[#fafaf9] shadow-xl">
      {/* Warm charcoal + amber/yellow gradients — no placeholder image text */}
      <div className="absolute inset-0 bg-[#171717]" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#171717] via-[#292524] to-[#1c1917]"
        aria-hidden
      />
      <div
        className="absolute -right-1/4 -top-1/2 h-[120%] w-[80%] rounded-full bg-gradient-to-bl from-[#f59e0b]/25 via-[#fbbf24]/12 to-transparent blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-1/4 -left-1/4 h-[70%] w-[70%] rounded-full bg-gradient-to-tr from-[#78350f]/40 via-[#f59e0b]/10 to-transparent blur-3xl"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/70 to-[#171717]/30"
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-3 text-sm text-[#fafaf9]/90"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/15 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-hub-pulse-soft rounded-full bg-[#f59e0b] opacity-90" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f59e0b]" />
            </span>
            Live store hours · {STORE.hoursSummary}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f59e0b]/15 px-3 py-1 text-[#fef3c7] ring-1 ring-[#f59e0b]/30">
            <MapPin className="size-4 shrink-0 text-[#fbbf24]" aria-hidden />
            Malcolm X Blvd, Dallas
          </span>
        </motion.div>

        <div className="max-w-2xl space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm font-medium uppercase tracking-[0.2em] text-[#fbbf24]/90"
          >
            {STORE.tagline}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            More Than Just a Quick Stop.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-lg leading-relaxed text-[#e7e5e4] sm:text-xl"
          >
            Serving the South Dallas community with daily essentials, fresh snacks, and a friendly
            face. Located right on Malcolm X Blvd.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-3 pt-2"
          >
            <Link
              href="#visit"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-2xl bg-[#f59e0b] px-6 text-[#171717] hover:bg-[#fbbf24]"
              )}
            >
              <Clock className="size-4" />
              Plan your visit
            </Link>
            <Link
              href="#community"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-2xl border-white/25 bg-white/5 text-[#fafaf9] hover:bg-white/10"
              )}
            >
              Request a product
            </Link>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
