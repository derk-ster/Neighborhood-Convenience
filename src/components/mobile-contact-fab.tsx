"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone, PhoneCall, X } from "lucide-react";
import { STORE } from "@/lib/site";

export function MobileContactFab() {
  const [open, setOpen] = useState(false);
  const tel = `tel:${STORE.phoneTel}`;
  const sms = `sms:${STORE.phoneTel}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 md:hidden">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 flex flex-col gap-3"
          >
            <a
              href={tel}
              className="flex items-center gap-3 rounded-2xl bg-[#171717] px-4 py-3 text-sm font-medium text-[#fafaf9] shadow-lg ring-1 ring-white/10"
            >
              <Phone className="size-5 text-[#f59e0b]" aria-hidden />
              Call {STORE.phoneDisplay}
            </a>
            <a
              href={sms}
              className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-[#171717] shadow-lg ring-1 ring-[#171717]/10"
            >
              <MessageCircle className="size-5 text-[#f59e0b]" aria-hidden />
              Text the store
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        layout
        onClick={() => setOpen((o) => !o)}
        className="flex size-14 items-center justify-center rounded-full bg-[#f59e0b] text-[#171717] shadow-xl ring-2 ring-[#171717]/10"
        aria-expanded={open}
        aria-label={open ? "Close contact options" : "Call or text the store"}
      >
        {open ? <X className="size-6" /> : <PhoneCall className="size-6" />}
      </motion.button>
    </div>
  );
}
