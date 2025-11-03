// src/pages/Index.tsx

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProfileSection from "@/components/ProfileSection"; // 1. Impor di sini
import FeatureGrid from "@/components/FeatureGrid";
import DashboardSection from "@/components/DashboardSection";
import StatsSection from "@/components/StatsSection";
import NewsSection from "@/components/NewsSection";
import ServiceStats from "@/components/ServiceStats";
import SocialMedia from "@/components/SocialMedia";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <ProfileSection /> {/* 2. Tambahkan di sini */}
        <FeatureGrid />
        <DashboardSection />
        <StatsSection />
        <NewsSection />
        <ServiceStats />
        <SocialMedia />
      </main>
      <Footer />
    </div>
  );
};

export default Index;