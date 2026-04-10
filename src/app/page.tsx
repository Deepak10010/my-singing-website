import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedMusic } from "@/components/home/FeaturedMusic";
import { UpcomingShows } from "@/components/home/UpcomingShows";
import { ShopTeaser } from "@/components/home/ShopTeaser";
import { GoldDivider } from "@/components/ui/GoldDivider";

export default function Home() {
  return (
    <>
      <HeroSection />
      <GoldDivider />
      <FeaturedMusic />
      <GoldDivider />
      <UpcomingShows />
      <GoldDivider />
      <ShopTeaser />
    </>
  );
}
