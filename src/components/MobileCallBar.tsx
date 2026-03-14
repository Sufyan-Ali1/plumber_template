"use client";

import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function MobileCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[#002052] border-t border-[#003080] safe-area-bottom">
      <a
        href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
        className="flex items-center justify-center gap-3 py-4 text-white font-bold"
      >
        <div className="w-10 h-10 bg-[#61CE70] rounded-full flex items-center justify-center">
          <Phone className="w-5 h-5 text-[#002052]" />
        </div>
        <span>Call Now: {siteConfig.phone}</span>
      </a>
    </div>
  );
}
