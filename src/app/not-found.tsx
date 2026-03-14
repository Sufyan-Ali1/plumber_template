import Link from "next/link";
import { Home, Phone, Wrench, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50">
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        {/* 404 Icon */}
        <div className="mb-8">
          <div className="w-24 h-24 bg-[#002052]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Wrench className="w-12 h-12 text-[#002052]" />
          </div>
          <h1 className="text-6xl font-bold text-[#002052] mb-2">404</h1>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Page Not Found
          </h2>
          <p className="text-gray-600 mb-8">
            Oops! The page you&apos;re looking for seems to have sprung a leak.
            Don&apos;t worry, our team is always here to help.
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-3 text-[#002052] hover:border-[#61CE70] hover:bg-[#61CE70]/5 transition-colors"
          >
            <Home className="w-5 h-5" />
            <span className="font-medium">Home</span>
          </Link>
          <Link
            href="/services"
            className="flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-3 text-[#002052] hover:border-[#61CE70] hover:bg-[#61CE70]/5 transition-colors"
          >
            <Wrench className="w-5 h-5" />
            <span className="font-medium">Services</span>
          </Link>
          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-3 text-[#002052] hover:border-[#61CE70] hover:bg-[#61CE70]/5 transition-colors"
          >
            <MapPin className="w-5 h-5" />
            <span className="font-medium">Contact</span>
          </Link>
        </div>

        {/* Emergency CTA */}
        <div className="bg-[#002052] rounded-xl p-6 text-white">
          <p className="text-sm text-gray-300 mb-3">Need urgent help?</p>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 bg-[#61CE70] hover:bg-[#4fb85e] text-[#002052] px-6 py-3 rounded-lg font-bold transition-colors"
          >
            <Phone className="w-5 h-5" />
            Call {siteConfig.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
