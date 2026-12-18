"use client";

import { useState } from "react";
import { ProductItem } from "../../data/storeData";
import { ExchangeRatesData, RateTicker } from "../rate-ticker";
import MobileHero from "../mobile-hero";
import HeroSection from "../HeroSection";
import CategoriesSection from "../CategoriesSection";
import FeaturedProductsSection from "../FeaturedProductsSection";
import HowItWorksSection from "../HowItWorksSection";
import CtaBandSection from "../CtaBandSection";
import FloatingWhatsAppButton from "../FloatingWhatsAppButton";
import OrderModal from "../OrderModal";

export function HomeClient({ rates }: { rates: ExchangeRatesData }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeOrderProduct, setActiveOrderProduct] =
    useState<ProductItem | null>(null);

  return (
    <div className="flex flex-col bg-bg-primary text-text-primary">
      <main className="flex-1">
        {/* <RateTicker rates={rates} /> */}
        <MobileHero rates={rates} />
        <HeroSection rates={rates} />
        <CategoriesSection />
        <FeaturedProductsSection
          onOrderProduct={(product) => setActiveOrderProduct(product)}
        />
        <HowItWorksSection />
        <CtaBandSection />
      </main>
      <FloatingWhatsAppButton />
      <OrderModal
        product={activeOrderProduct}
        onClose={() => setActiveOrderProduct(null)}
      />
    </div>
  );
}
