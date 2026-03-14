import { Phone, Clock, Shield, Star } from "lucide-react";
import { siteConfig, stats } from "@/lib/data";

interface CTASectionProps {
  variant?: "default" | "compact";
}

export default function CTASection({ variant = "default" }: CTASectionProps) {
  if (variant === "compact") {
    return (
      <section className="bg-[#DD5E03] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-white text-center md:text-left">
              <h3 className="text-xl font-bold">Need a Plumber Right Now?</h3>
              <p className="text-white/80">Available 24/7 for emergency services</p>
            </div>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 bg-white text-[#DD5E03] px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
            >
              <Phone className="w-5 h-5" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gradient-to-r from-[#002052] to-[#003080] py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Fix Your Plumbing Problems?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Don&apos;t let plumbing issues disrupt your life. Our expert plumbers are ready
              to help you today with fast, reliable service and upfront pricing.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#61CE70]/20 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#61CE70]" />
                </div>
                <div>
                  <div className="font-bold">24/7</div>
                  <div className="text-sm text-gray-300">Available</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#61CE70]/20 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-[#61CE70]" />
                </div>
                <div>
                  <div className="font-bold">Licensed</div>
                  <div className="text-sm text-gray-300">& Insured</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#61CE70]/20 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-[#61CE70]" />
                </div>
                <div>
                  <div className="font-bold">{stats.rating} Stars</div>
                  <div className="text-sm text-gray-300">{stats.reviews} Reviews</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center gap-2 bg-[#61CE70] hover:bg-[#4fb85e] text-[#002052] px-8 py-4 rounded-lg font-bold text-lg transition-colors"
              >
                <Phone className="w-6 h-6" />
                {siteConfig.phone}
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors"
              >
                Request a Quote
              </a>
            </div>
          </div>

          {/* Visual */}
          <div className="hidden lg:block">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
              <div className="bg-[#61CE70] w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Phone className="w-12 h-12 text-[#002052]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Call Us Anytime
              </h3>
              <p className="text-gray-300 mb-6">
                Our friendly team is ready to take your call and dispatch a plumber to your location.
              </p>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-3xl font-bold text-[#61CE70]">{siteConfig.phone}</div>
                <div className="text-sm text-gray-300 mt-1">$0 Call-Out Fee*</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
