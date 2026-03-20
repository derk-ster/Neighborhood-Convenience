import Link from "next/link";
import { Instagram, Facebook } from "lucide-react";
import { STORE } from "@/lib/site";

const social = [
  { href: "https://instagram.com", label: "Instagram", icon: Instagram },
  { href: "https://facebook.com", label: "Facebook", icon: Facebook },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-[#171717]/10 bg-[#171717] text-[#e7e5e4]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-heading text-lg font-semibold text-[#fafaf9]">{STORE.name}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#a8a29e]">
              Proudly serving South Dallas — daily essentials, cold drinks, and a team that
              remembers your name.
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#78716c]">
              Connect
            </p>
            <ul className="mt-3 flex flex-wrap gap-4">
              {social.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl px-2 py-1 text-sm text-[#fafaf9] transition hover:bg-white/10"
                  >
                    <Icon className="size-4 text-[#f59e0b]" aria-hidden />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-[#78716c]">
              Social links are placeholders — replace with your real profiles.
            </p>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-8 text-center text-sm text-[#a8a29e]">
          Proudly serving South Dallas · {STORE.addressLine}
        </p>
      </div>
    </footer>
  );
}
