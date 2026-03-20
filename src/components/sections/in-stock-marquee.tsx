"use client";

import { Snowflake, Milk, PlugZap, CupSoda } from "lucide-react";
import { RevealItem, RevealSection } from "@/components/motion/reveal";

const items = [
  { icon: Snowflake, label: "Bagged Ice", emoji: "🧊" },
  { icon: Milk, label: "Gallon Milk", emoji: "🥛" },
  { icon: PlugZap, label: "Mobile Chargers", emoji: "🔋" },
  { icon: CupSoda, label: "Cold Sodas", emoji: "🥤" },
] as const;

function Row() {
  return (
    <div className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14">
      {items.map(({ icon: Icon, label, emoji }) => (
        <div
          key={label}
          className="flex items-center gap-3 rounded-2xl bg-white px-6 py-4 shadow-md ring-1 ring-[#171717]/8"
        >
          <span className="text-2xl" aria-hidden>
            {emoji}
          </span>
          <Icon className="size-6 shrink-0 text-[#f59e0b]" aria-hidden />
          <span className="whitespace-nowrap font-medium text-[#171717]">{label}</span>
        </div>
      ))}
    </div>
  );
}

export function InStockMarquee() {
  return (
    <RevealSection className="border-b border-[#171717]/10 bg-[#fafaf9] py-14 sm:py-16">
      <RevealItem className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-6 text-center font-heading text-sm font-medium uppercase tracking-[0.18em] text-[#78716c]">
          In-stock highlights
        </p>
        <h2 className="mb-10 text-center font-heading text-2xl font-semibold text-[#171717] sm:text-3xl">
          Neighbors stop in for these every day
        </h2>
        <div className="relative overflow-hidden rounded-2xl py-2">
          <div className="flex w-max animate-hub-marquee">
            <Row />
            <Row />
          </div>
        </div>
      </RevealItem>
    </RevealSection>
  );
}
