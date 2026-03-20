"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { RevealItem, RevealSection } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function CommunityRequests() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <RevealSection id="community" className="bg-[#f5f5f4] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealItem className="mx-auto max-w-2xl">
          <Card className="rounded-2xl border-0 bg-white shadow-xl ring-1 ring-[#171717]/8">
            <CardHeader>
              <CardTitle className="font-heading text-2xl text-[#171717]">Community requests</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Tell us what you&apos;d like to see on the shelves — snacks, drinks, household
                items, or something seasonal. We read every note.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {sent ? (
                <p
                  className="rounded-2xl bg-[#ecfdf5] px-4 py-6 text-center text-[#065f46] ring-1 ring-[#10b981]/30"
                  role="status"
                >
                  Thanks — we received your note. See you on Malcolm X Blvd!
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your name</Label>
                    <Input id="name" name="name" required placeholder="First name or nickname" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="product">Product or brand</Label>
                    <Input
                      id="product"
                      name="product"
                      required
                      placeholder="e.g. peach tea, allergy-friendly snacks"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="details">Anything else we should know?</Label>
                    <Textarea
                      id="details"
                      name="details"
                      rows={4}
                      placeholder="Size, flavor, how often you’d buy it…"
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full rounded-2xl bg-[#f59e0b] text-[#171717] hover:bg-[#fbbf24] sm:w-auto">
                    <Send className="size-4" />
                    Send to the team
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </RevealItem>
      </div>
    </RevealSection>
  );
}
