import { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, Droplets, Flame, Search, Gauge, Bath, Wrench, Construction, Sparkles, Droplet, ShowerHead, UtensilsCrossed, Phone, ArrowRight } from "lucide-react";
import { services, siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Plumbing Services | Fix-It Right Plumbing Melbourne, Geelong & Canberra",
  description: "Full range of plumbing services including emergency plumbing, blocked drains, hot water systems, leak detection, gas fitting, and more. 24/7 service available.",
};

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  AlertCircle,
  Droplets,
  Flame,
  Search,
  Gauge,
  Bath,
  Wrench,
  Construction,
  Sparkles,
  Droplet,
  ShowerHead,
  UtensilsCrossed,
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#002052] via-[#003080] to-[#002052] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Plumbing Services
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Comprehensive plumbing solutions for homes and businesses across Melbourne,
            Geelong, and Canberra. Available 24/7 for emergencies.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const IconComponent = iconMap[service.icon] || Wrench;
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-[#61CE70]/30 transition-all group"
                >
                  <div className="w-12 h-12 bg-[#002052]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#61CE70]/20 transition-colors">
                    <IconComponent className="w-6 h-6 text-[#002052]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#002052] mb-2">
                    {service.name}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-[#DD5E03] font-semibold text-sm hover:gap-2 transition-all"
                  >
                    Get a Quote
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Single CTA Section */}
      <section className="py-16 lg:py-20 bg-[#002052] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Fix Your Plumbing Issue?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Our licensed plumbers are available 24/7. Get fast, reliable service with upfront pricing and no hidden fees.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center gap-2 bg-[#61CE70] hover:bg-[#4fb85e] text-[#002052] px-8 py-4 rounded-lg font-bold text-lg transition-colors"
            >
              <Phone className="w-6 h-6" />
              Call {siteConfig.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors"
            >
              Request Free Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
