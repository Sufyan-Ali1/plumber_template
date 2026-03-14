import { Metadata } from "next";
import { Phone, Star, Clock, Shield, MapPin, CheckCircle } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import ReviewCard from "@/components/ReviewCard";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import { services, reviews, serviceAreas, siteConfig, stats } from "@/lib/data";

const area = serviceAreas.find((a) => a.id === "melbourne")!;

export const metadata: Metadata = {
  title: `Plumber Melbourne | ${stats.reviews} Reviews | Fix-It Right Plumbing`,
  description: `Professional plumber in Melbourne. 24/7 emergency plumbing, blocked drains, hot water systems. ${stats.reviews} reviews, ${stats.rating}-star rating. $0 call-out fee.`,
};

export default function PlumberMelbourne() {
  const melbourneReviews = reviews.filter((r) => r.location === "Melbourne");

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#002052] via-[#003080] to-[#002052] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <MapPin className="w-4 h-4 text-[#61CE70]" />
                <span className="text-sm font-medium">{area.name}, {area.state}</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Plumber Melbourne
                <span className="block text-[#61CE70]">Melbourne Locals Love Our Plumbers</span>
              </h1>

              <p className="text-lg text-gray-300 mb-8">
                {area.description} With over {stats.reviews} genuine reviews and a {stats.rating}-star rating,
                we&apos;re Melbourne&apos;s most trusted plumbing service.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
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
                  Get Free Quote
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="flex justify-center mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <div className="text-sm text-gray-300">{stats.reviews} Reviews</div>
                </div>
                <div className="text-center">
                  <Clock className="w-6 h-6 mx-auto mb-1 text-[#61CE70]" />
                  <div className="text-sm text-gray-300">24/7 Service</div>
                </div>
                <div className="text-center">
                  <Shield className="w-6 h-6 mx-auto mb-1 text-[#61CE70]" />
                  <div className="text-sm text-gray-300">Licensed</div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-4">Melbourne Suburbs We Service</h3>
                <div className="grid grid-cols-2 gap-3">
                  {area.suburbs.map((suburb) => (
                    <div key={suburb} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#61CE70]" />
                      <span className="text-gray-300">{suburb}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm text-gray-400">
                  + All other Melbourne suburbs
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#002052] mb-4">
              Plumbing Services in Melbourne
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From emergency repairs to routine maintenance, we offer comprehensive
              plumbing services across all Melbourne suburbs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.filter((s) => s.featured).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Compact CTA */}
      <CTASection variant="compact" />

      {/* Reviews Section */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#002052] mb-4">
              What Melbourne Customers Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See why Melbourne residents trust us for their plumbing needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {melbourneReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection limit={5} />

      {/* Final CTA */}
      <CTASection />
    </>
  );
}
