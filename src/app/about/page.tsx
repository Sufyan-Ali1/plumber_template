import { Metadata } from "next";
import { Shield, Clock, Star, Users, Award, ThumbsUp, Phone } from "lucide-react";
import CTASection from "@/components/CTASection";
import { siteConfig, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us | Fix-It Right Plumbing Melbourne, Geelong & Canberra",
  description: "Learn about Fix-It Right Plumbing - your trusted plumbing experts in Melbourne, Geelong, and Canberra. Licensed, insured, and committed to excellence.",
};

const values = [
  {
    icon: ThumbsUp,
    title: "Quality Workmanship",
    description: "We take pride in every job, ensuring the highest standards of workmanship on every project.",
  },
  {
    icon: Clock,
    title: "Reliability",
    description: "When we say we'll be there, we'll be there. Punctuality and dependability are core to our service.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "Honest pricing, transparent communication, and ethical business practices guide everything we do.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Your satisfaction is our priority. We listen, understand, and deliver solutions that work for you.",
  },
];

const achievements = [
  { number: stats.reviews, label: "Customer Reviews" },
  { number: stats.rating, label: "Star Rating" },
  { number: "15+", label: "Years Experience" },
  { number: "50+", label: "Expert Plumbers" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#002052] via-[#003080] to-[#002052] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                About Fix-It Right Plumbing
              </h1>
              <p className="text-lg text-gray-300 mb-8">
                For over 15 years, Fix-It Right Plumbing has been providing exceptional
                plumbing services to homes and businesses across Melbourne, Geelong, and
                Canberra. Our commitment to quality, reliability, and customer satisfaction
                has made us one of Australia&apos;s most trusted plumbing companies.
              </p>
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 bg-[#61CE70] hover:bg-[#4fb85e] text-[#002052] px-8 py-4 rounded-lg font-bold text-lg transition-colors"
              >
                <Phone className="w-6 h-6" />
                {siteConfig.phone}
              </a>
            </div>
            <div className="hidden lg:grid grid-cols-2 gap-4">
              {achievements.map((item) => (
                <div
                  key={item.label}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
                >
                  <div className="text-3xl font-bold text-[#61CE70] mb-1">
                    {item.number}
                  </div>
                  <div className="text-sm text-gray-300">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#002052] mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Fix-It Right Plumbing was founded with a simple mission: to provide
                  honest, reliable plumbing services that customers can trust. What started
                  as a small family business has grown into one of the leading plumbing
                  companies in Australia.
                </p>
                <p>
                  Today, our team of over 50 licensed plumbers serves thousands of
                  customers across Melbourne, Geelong, and Canberra. We&apos;ve built our
                  reputation on quality workmanship, fair pricing, and exceptional
                  customer service.
                </p>
                <p>
                  Whether it&apos;s a simple tap repair or a complex commercial installation,
                  we approach every job with the same level of professionalism and care.
                  Our {stats.reviews} customer reviews and {stats.rating}-star rating
                  are a testament to our commitment to excellence.
                </p>
              </div>
            </div>
            <div className="bg-gray-100 rounded-2xl p-8 lg:p-12">
              <div className="flex items-center gap-4 mb-6">
                <Award className="w-12 h-12 text-[#DD5E03]" />
                <div>
                  <h3 className="text-xl font-bold text-[#002052]">Licensed & Insured</h3>
                  <p className="text-gray-600">Fully certified professionals</p>
                </div>
              </div>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#61CE70] rounded-full"></span>
                  Master Plumbers Association Members
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#61CE70] rounded-full"></span>
                  Fully Licensed Gas Fitters
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#61CE70] rounded-full"></span>
                  $20 Million Public Liability Insurance
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#61CE70] rounded-full"></span>
                  WorkCover Compliant
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#61CE70] rounded-full"></span>
                  Police Checked Team Members
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#002052] mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and set us apart from the competition.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100"
              >
                <div className="w-14 h-14 mx-auto mb-4 bg-[#002052]/10 rounded-full flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-[#002052]" />
                </div>
                <h3 className="text-lg font-bold text-[#002052] mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#002052] mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our team of expert plumbers is dedicated to providing the best service
              possible. Each member brings years of experience and a passion for
              quality workmanship.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Melbourne Team", count: "20+ Plumbers", area: "Servicing all Melbourne suburbs" },
              { name: "Geelong Team", count: "15+ Plumbers", area: "Servicing Geelong & surrounds" },
              { name: "Canberra Team", count: "15+ Plumbers", area: "Servicing the ACT region" },
            ].map((team) => (
              <div
                key={team.name}
                className="bg-gradient-to-br from-[#002052] to-[#003080] rounded-xl p-8 text-white text-center"
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                  <Users className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold mb-2">{team.name}</h3>
                <p className="text-[#61CE70] font-semibold mb-2">{team.count}</p>
                <p className="text-gray-300 text-sm">{team.area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </>
  );
}
