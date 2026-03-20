"use client";

import Image from "next/image";
import { useState } from "react";
import { Accessibility, Check, Copy, ExternalLink, MapPin } from "lucide-react";
import { RevealItem, RevealSection } from "@/components/motion/reveal";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { STORE } from "@/lib/site";

const storefront =
  "https://placehold.co/900x560/1c1917/f59e0b/png?text=South+Dallas+Storefront&font=lato";

export function LocationAccessibility() {
  const [copied, setCopied] = useState(false);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(STORE.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <RevealSection id="visit" className="bg-[#fafaf9] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-8">
        <RevealItem className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl ring-1 ring-[#171717]/10">
          <Image
            src={storefront}
            alt="Warm storefront at Neighborhood Convenience on Malcolm X Blvd (placeholder image)"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </RevealItem>
        <RevealItem className="space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#78716c]">
            Location &amp; accessibility
          </p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
            Open 7 days a week
          </h2>
          <p className="text-lg font-medium text-[#171717]">{STORE.hoursSummary}</p>
          <Card className="rounded-2xl border-0 bg-white shadow-lg ring-1 ring-[#171717]/8">
            <CardContent className="space-y-4 pt-6">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[#f59e0b]" aria-hidden />
                <div>
                  <p className="font-medium text-[#171717]">{STORE.addressLine}</p>
                  <p className="text-muted-foreground">{STORE.cityStateZip}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  className="rounded-2xl"
                  onClick={copyAddress}
                >
                  {copied ? <Check className="size-4 text-emerald-600" /> : <Copy className="size-4" />}
                  {copied ? "Copied!" : "Copy address"}
                </Button>
                <a
                  href={STORE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "rounded-2xl bg-[#171717] text-[#fafaf9] hover:bg-[#171717]/90"
                  )}
                >
                  <ExternalLink className="size-4" />
                  Open in Maps
                </a>
              </div>
              <div className="flex items-start gap-3 rounded-2xl bg-[#fafaf9] px-4 py-3 text-sm text-muted-foreground">
                <Accessibility className="mt-0.5 size-5 shrink-0 text-[#f59e0b]" aria-hidden />
                <p>
                  Street-level entry and wide aisles — ask a team member if you need help reaching
                  an item.
                </p>
              </div>
            </CardContent>
          </Card>
        </RevealItem>
      </div>
    </RevealSection>
  );
}
