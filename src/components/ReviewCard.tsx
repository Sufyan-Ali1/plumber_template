import { Star, Quote } from "lucide-react";

interface ReviewCardProps {
  review: {
    id: number;
    name: string;
    location: string;
    rating: number;
    text: string;
    date: string;
  };
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 h-full flex flex-col">
      {/* Quote Icon */}
      <div className="mb-4">
        <Quote className="w-8 h-8 text-[#DD5E03]/20" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < review.rating
                ? "fill-yellow-400 text-yellow-400"
                : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
      </div>

      {/* Review Text */}
      <p className="text-gray-600 mb-4 flex-1 leading-relaxed">
        &ldquo;{review.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div>
          <div className="font-semibold text-[#002052]">{review.name}</div>
          <div className="text-sm text-gray-500">{review.location}</div>
        </div>
        <div className="text-sm text-gray-400">{review.date}</div>
      </div>
    </div>
  );
}
