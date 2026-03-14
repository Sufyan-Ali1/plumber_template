import Link from "next/link";
import { ArrowRight, AlertCircle, Droplets, Flame, Search, Gauge, Bath, Wrench, Construction, Sparkles, Droplet, ShowerHead, UtensilsCrossed } from "lucide-react";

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

interface ServiceCardProps {
  service: {
    id: string;
    name: string;
    description: string;
    icon: string;
  };
  variant?: "default" | "compact";
}

export default function ServiceCard({ service, variant = "default" }: ServiceCardProps) {
  const IconComponent = iconMap[service.icon] || Wrench;

  if (variant === "compact") {
    return (
      <Link
        href={`/services#${service.id}`}
        className="group flex items-center gap-4 p-4 bg-white rounded-lg hover:shadow-md transition-all border border-gray-100"
      >
        <div className="w-12 h-12 bg-[#002052]/10 rounded-lg flex items-center justify-center group-hover:bg-[#DD5E03]/10 transition-colors">
          <IconComponent className="w-6 h-6 text-[#002052] group-hover:text-[#DD5E03] transition-colors" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-[#002052] group-hover:text-[#DD5E03] transition-colors">
            {service.name}
          </h3>
        </div>
        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#DD5E03] group-hover:translate-x-1 transition-all" />
      </Link>
    );
  }

  return (
    <div className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100 h-full flex flex-col">
      <div className="w-16 h-16 mb-4 bg-[#002052]/10 rounded-xl flex items-center justify-center group-hover:bg-[#DD5E03]/10 transition-colors">
        <IconComponent className="w-8 h-8 text-[#002052] group-hover:text-[#DD5E03] transition-colors" />
      </div>
      <h3 className="text-xl font-bold text-[#002052] mb-3 group-hover:text-[#DD5E03] transition-colors">
        {service.name}
      </h3>
      <p className="text-gray-600 mb-4 flex-1">
        {service.description}
      </p>
      <Link
        href={`/services#${service.id}`}
        className="inline-flex items-center gap-2 text-[#DD5E03] font-semibold hover:gap-3 transition-all"
      >
        Learn More
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
