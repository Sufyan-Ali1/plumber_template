"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, ChevronDown, MapPin } from "lucide-react";
import { navLinks, siteConfig, services, serviceAreas } from "@/lib/data";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-[#002052]">Fix-It Right</span>
              <span className="text-sm text-[#DD5E03] font-semibold">PLUMBING</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              if (link.name === "Services") {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown("services")}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={link.href}
                      className="flex items-center px-4 py-2 text-[#002052] hover:text-[#DD5E03] font-medium transition-colors"
                    >
                      {link.name}
                      <ChevronDown className={`ml-1 w-4 h-4 transition-transform ${openDropdown === "services" ? "rotate-180" : ""}`} />
                    </Link>
                    {openDropdown === "services" && (
                      <div className="absolute top-full left-0 w-64 bg-white shadow-lg rounded-lg py-2 border-t-3 border-[#DD5E03]">
                        {services.filter(s => s.featured).map((service) => (
                          <Link
                            key={service.id}
                            href={`/services#${service.id}`}
                            className="block px-4 py-2 text-[#002052] hover:bg-gray-50 hover:text-[#DD5E03] transition-colors"
                          >
                            {service.name}
                          </Link>
                        ))}
                        <div className="border-t border-gray-100 mt-2 pt-2">
                          <Link
                            href="/services"
                            className="block px-4 py-2 text-[#DD5E03] font-semibold hover:bg-gray-50"
                          >
                            View All Services
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              if (link.name === "Locations") {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown("locations")}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button className="flex items-center px-4 py-2 text-[#002052] hover:text-[#DD5E03] font-medium transition-colors">
                      {link.name}
                      <ChevronDown className={`ml-1 w-4 h-4 transition-transform ${openDropdown === "locations" ? "rotate-180" : ""}`} />
                    </button>
                    {openDropdown === "locations" && (
                      <div className="absolute top-full left-0 w-64 bg-white shadow-lg rounded-lg py-2 border-t-3 border-[#DD5E03]">
                        {serviceAreas.map((area) => (
                          <Link
                            key={area.id}
                            href={`/${area.slug}`}
                            className="flex items-center gap-2 px-4 py-2 text-[#002052] hover:bg-gray-50 hover:text-[#DD5E03] transition-colors"
                          >
                            <MapPin className="w-4 h-4" />
                            Plumber {area.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 text-[#002052] hover:text-[#DD5E03] font-medium transition-colors"
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 bg-[#DD5E03] hover:bg-[#c45303] text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <Phone className="w-5 h-5" />
              {siteConfig.phone}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-[#002052]"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-1">
            {/* Home */}
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-3 text-[#002052] hover:bg-gray-50 rounded-lg font-medium"
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div>
              <button
                onClick={() => setMobileDropdown(mobileDropdown === "services" ? null : "services")}
                className="flex items-center justify-between w-full px-4 py-3 text-[#002052] hover:bg-gray-50 rounded-lg font-medium"
              >
                Services
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileDropdown === "services" ? "rotate-180" : ""}`} />
              </button>
              {mobileDropdown === "services" && (
                <div className="pl-4 space-y-1">
                  {services.filter(s => s.featured).map((service) => (
                    <Link
                      key={service.id}
                      href={`/services#${service.id}`}
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-4 py-2 text-gray-600 hover:text-[#DD5E03]"
                    >
                      {service.name}
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-4 py-2 text-[#DD5E03] font-semibold"
                  >
                    View All Services
                  </Link>
                </div>
              )}
            </div>

            {/* Locations Dropdown */}
            <div>
              <button
                onClick={() => setMobileDropdown(mobileDropdown === "locations" ? null : "locations")}
                className="flex items-center justify-between w-full px-4 py-3 text-[#002052] hover:bg-gray-50 rounded-lg font-medium"
              >
                Locations
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileDropdown === "locations" ? "rotate-180" : ""}`} />
              </button>
              {mobileDropdown === "locations" && (
                <div className="pl-4 space-y-1">
                  {serviceAreas.map((area) => (
                    <Link
                      key={area.id}
                      href={`/${area.slug}`}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-[#DD5E03]"
                    >
                      <MapPin className="w-4 h-4" />
                      Plumber {area.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* About */}
            <Link
              href="/about"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-3 text-[#002052] hover:bg-gray-50 rounded-lg font-medium"
            >
              About
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-3 text-[#002052] hover:bg-gray-50 rounded-lg font-medium"
            >
              Contact
            </Link>

            {/* Phone CTA */}
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex items-center justify-center gap-2 bg-[#DD5E03] text-white px-6 py-3 rounded-lg font-semibold mt-4"
            >
              <Phone className="w-5 h-5" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
