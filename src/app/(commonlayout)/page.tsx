// import Image from "next/image";

import BestSellersSection from "@/components/home/BestSellersSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import HeroSection from "@/components/home/HeroSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <CategoriesSection />
      <BestSellersSection />
      <WhyChooseUsSection />
    </main>
  );
}
