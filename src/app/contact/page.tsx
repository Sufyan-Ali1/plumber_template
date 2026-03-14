import { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { siteConfig, serviceAreas, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us | Fix-It Right Plumbing Melbourne, Geelong & Canberra",
  description: "Contact Fix-It Right Plumbing for all your plumbing needs. Available 24/7 for emergencies. Call us or fill out our contact form for a free quote.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#002052] via-[#003080] to-[#002052] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contact Us
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Have a plumbing emergency? Need a quote? We&apos;re here to help 24/7.
            Get in touch with our friendly team today.
          </p>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 bg-[#61CE70] hover:bg-[#4fb85e] text-[#002052] px-8 py-4 rounded-lg font-bold text-lg transition-colors"
          >
            <Phone className="w-6 h-6" />
            {siteConfig.phone}
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-[#002052] mb-6">
                  Send Us a Message
                </h2>
                <ContactForm />
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Phone */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#61CE70]/20 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-[#61CE70]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#002052]">Phone</h3>
                    <a
                      href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                      className="text-[#DD5E03] font-bold text-lg hover:underline"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  Available 24/7 for emergencies
                </p>
              </div>

              {/* Email */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#002052]/10 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-[#002052]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#002052]">Email</h3>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-[#DD5E03] hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  We respond within 1 business hour
                </p>
              </div>

              {/* Hours */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#DD5E03]/10 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-[#DD5E03]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#002052]">Business Hours</h3>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-medium">7:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-medium">8:00 AM - 4:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-medium">Emergency Only</span>
                  </li>
                </ul>
                <div className="mt-4 p-3 bg-[#61CE70]/10 rounded-lg">
                  <p className="text-sm text-[#002052] font-medium">
                    24/7 Emergency Service Available
                  </p>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="bg-gradient-to-br from-[#002052] to-[#003080] rounded-xl p-6 text-white">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#61CE70] mb-1">
                    {stats.reviews}
                  </div>
                  <div className="text-sm text-gray-300 mb-4">Customer Reviews</div>
                  <div className="flex justify-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <div className="text-sm text-gray-300">
                    {stats.rating} Star Average Rating
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#002052] mb-4">
              Our Service Areas
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We provide plumbing services across Melbourne, Geelong, and Canberra.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {serviceAreas.map((area) => (
              <div
                key={area.id}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="w-6 h-6 text-[#DD5E03]" />
                  <h3 className="text-xl font-bold text-[#002052]">
                    {area.name}, {area.state}
                  </h3>
                </div>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <div className="flex flex-wrap gap-2">
                  {area.suburbs.map((suburb) => (
                    <span
                      key={suburb}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                    >
                      {suburb}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 bg-gray-200 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Google Maps Integration</p>
            <p className="text-sm text-gray-400">Add your Google Maps embed here</p>
          </div>
        </div>
      </section>
    </>
  );
}
