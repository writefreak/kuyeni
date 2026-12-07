"use client";

import { useState } from "react";
import { ProductItem } from "../../data/storeData";
import Navbar from "../../components/Navbar";
import HeroSection from "../../components/HeroSection";
import CategoriesSection from "../../components/CategoriesSection";
import FeaturedProductsSection from "../../components/FeaturedProductsSection";
import HowItWorksSection from "../../components/HowItWorksSection";
import CtaBandSection from "../../components/CtaBandSection";
import Footer from "../../components/Footer";
import FloatingWhatsAppButton from "../../components/FloatingWhatsAppButton";
import OrderModal from "../../components/OrderModal";
import TestHero from "../../components/test-hero";
import MobileHero from "../../components/mobile-hero";
export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeOrderProduct, setActiveOrderProduct] =
    useState<ProductItem | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-bg-primary text-text-primary">
      {/* <Navbar /> */}
      <main className="flex-1">
        {/* <TestHero /> */}
        <MobileHero />
        <HeroSection />
        <CategoriesSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          durationSeconds={60}
        />
        <FeaturedProductsSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOrderProduct={(product) => setActiveOrderProduct(product)}
        />
        <HowItWorksSection />
        <CtaBandSection />
        {/* <ContactSection /> */}
      </main>
      {/* <Footer /> */}
      <FloatingWhatsAppButton />
      <OrderModal
        product={activeOrderProduct}
        onClose={() => setActiveOrderProduct(null)}
      />
    </div>
  );
}
