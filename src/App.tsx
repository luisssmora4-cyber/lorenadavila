import { useState } from "react";
import { LiquidGlassNavbar } from "@/components/ui/LiquidGlassNavbar";
import { Cover } from "@/components/sections/Cover";
import { About } from "@/components/sections/About";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { Measurements } from "@/components/sections/Measurements";
import { Metrics } from "@/components/sections/Metrics";
import { Pricing } from "@/components/sections/Pricing";
import { Brands } from "@/components/sections/Brands";
import { Contact } from "@/components/sections/Contact";
import { PortfolioModal } from "@/components/sections/PortfolioModal";

export default function App() {
  const [portfolioOpen, setPortfolioOpen] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#3F3734]">
      <LiquidGlassNavbar />

      <main>
        <Cover />
        <About onOpenPortfolio={() => setPortfolioOpen(true)} />
        <WhatIDo />
        <Measurements />
        <Metrics />
        <Pricing />
        <Brands />
        <Contact />
      </main>

      <PortfolioModal open={portfolioOpen} onClose={() => setPortfolioOpen(false)} />
    </div>
  );
}
