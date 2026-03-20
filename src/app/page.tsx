import { Hero } from "@/components/sections/hero";
import { InStockMarquee } from "@/components/sections/in-stock-marquee";
import { TrustCommunity } from "@/components/sections/trust-community";
import { CommunityRequests } from "@/components/sections/community-requests";
import { LocationAccessibility } from "@/components/sections/location-accessibility";
import { SiteFooter } from "@/components/sections/site-footer";
import { MobileContactFab } from "@/components/mobile-contact-fab";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <InStockMarquee />
        <TrustCommunity />
        <CommunityRequests />
        <LocationAccessibility />
      </main>
      <SiteFooter />
      <MobileContactFab />
    </>
  );
}
