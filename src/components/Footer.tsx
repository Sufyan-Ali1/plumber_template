import Link from "next/link";
import { Phone, Mail, Clock, Star, Shield } from "lucide-react";
import { siteConfig, stats } from "@/lib/data";

export default function Footer() {
  const quickLinks = [
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Melbourne", href: "/plumber-melbourne" },
    { name: "Geelong", href: "/plumber-geelong" },
    { name: "Canberra", href: "/plumber-canberra" },
  ];

  return (
    <footer className="bg-[#002052] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1: Logo & Tagline */}
          <div>
            <div className="mb-4">
              <span className="text-2xl font-bold text-white">Fix-It Right</span>
              <span className="block text-sm text-[#61CE70] font-semibold">PLUMBING</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Professional plumbing services across Melbourne, Geelong, and Canberra.
              Trusted by thousands of customers for over 15 years.
            </p>
            {/* License Badge */}
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Shield className="w-4 h-4" />
              <span>{siteConfig.license}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-[#61CE70] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & CTA */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3 mb-6">
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-gray-300 hover:text-[#61CE70] transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-gray-300 hover:text-[#61CE70] transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                {siteConfig.email}
              </a>
              <div className="flex items-center gap-3 text-gray-300 text-sm">
                <Clock className="w-4 h-4" />
                24/7 Emergency Service
              </div>
            </div>

            {/* CTA Button */}
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 bg-[#61CE70] hover:bg-[#4fb85e] text-[#002052] px-5 py-2.5 rounded-lg font-semibold transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>

            {/* Trust Badge */}
            <div className="mt-4 flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm text-gray-300">
                {stats.rating} · {stats.reviews} reviews
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-gray-400 text-xs">
              © {new Date().getFullYear()} Fix-It Right Plumbing. All rights reserved. | {siteConfig.license}
            </p>
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <span>·</span>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
