import { Clock, Shield, Star, DollarSign } from "lucide-react";
import { whyChooseUs } from "@/lib/data";

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  Clock,
  Shield,
  Star,
  DollarSign,
};

export default function TrustBadges() {
  return (
    <section className="py-8 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {whyChooseUs.map((item) => {
            const IconComponent = iconMap[item.icon];
            return (
              <div
                key={item.title}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-[#61CE70]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  {IconComponent && <IconComponent className="w-5 h-5 text-[#61CE70]" />}
                </div>
                <div>
                  <h3 className="font-semibold text-[#002052] text-sm">{item.title}</h3>
                  <p className="text-xs text-gray-500">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
