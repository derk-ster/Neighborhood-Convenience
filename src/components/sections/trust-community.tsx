"use client";

import { BadgeCheck, HeartHandshake } from "lucide-react";
import { RevealItem, RevealSection } from "@/components/motion/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { STORE } from "@/lib/site";

export function TrustCommunity() {
  return (
    <RevealSection className="bg-[#fafaf9] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealItem className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#171717] shadow-md ring-1 ring-[#171717]/10">
            <BadgeCheck className="size-5 text-[#f59e0b]" aria-hidden />
            Since {STORE.sinceYear} · Locally owned &amp; operated
          </div>
        </RevealItem>
        <RevealItem>
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="rounded-2xl border-0 bg-white shadow-lg ring-1 ring-[#171717]/8">
              <CardContent className="flex flex-col gap-4 pt-8">
                <HeartHandshake className="size-10 text-[#f59e0b]" aria-hidden />
                <h3 className="font-heading text-xl font-semibold text-[#171717]">
                  Built for neighbors, not just transactions
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  We&apos;re a small team that lives here too. When you walk in, you&apos;re
                  supporting neighbors who keep the lights on late and stock what you actually
                  asked for.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl border-0 bg-[#171717] text-[#fafaf9] shadow-lg ring-1 ring-white/10">
              <CardContent className="flex flex-col gap-4 pt-8">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#fbbf24]">
                  Our promise
                </p>
                <h3 className="font-heading text-xl font-semibold">Fair prices, full shelves</h3>
                <p className="leading-relaxed text-[#e7e5e4]">
                  From cold drinks on a hot day to last-minute dinner staples, we work to keep
                  high-demand items in stock — especially when you&apos;re in a hurry.
                </p>
              </CardContent>
            </Card>
          </div>
        </RevealItem>
      </div>
    </RevealSection>
  );
}
