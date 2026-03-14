"use client";

import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function PulsingCallButton() {
  return (
    <a
      href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
      className="fixed bottom-6 right-6 z-50 group hidden lg:block"
      aria-label="Call us now"
    >
      {/* Pulsing rings */}
      <span className="absolute inset-0 rounded-full bg-[#61CE70] pulse-ring" />
      <span className="absolute inset-0 rounded-full bg-[#61CE70] pulse-ring" style={{ animationDelay: "0.5s" }} />

      {/* Button */}
      <span className="relative flex items-center justify-center w-16 h-16 bg-[#61CE70] rounded-full shadow-lg hover:bg-[#4fb85e] transition-colors">
        <Phone className="w-7 h-7 text-[#002052]" />
      </span>

      {/* Tooltip */}
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#002052] text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Call Now: {siteConfig.phone}
      </span>
    </a>
  );
}
