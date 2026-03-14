import { Phone, AlertTriangle } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function EmergencyBanner() {
  return (
    <div className="bg-[#DD5E03] text-white py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            <span className="hidden sm:inline font-medium">Plumbing Emergency?</span>
            <span className="sm:hidden font-medium">Emergency?</span>
          </div>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 bg-white text-[#DD5E03] px-4 py-1 rounded-full font-bold hover:bg-gray-100 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">{siteConfig.phone}</span>
            <span className="sm:hidden">Call Now</span>
          </a>
          <span className="hidden md:inline text-white/80">Available 24/7</span>
        </div>
      </div>
    </div>
  );
}
