import Image from "next/image";

import {
  MapPin,
  CalendarDays,
  Users,
  Star,
} from "lucide-react";

interface PackageCardProps {
  trip: {
    id: number;
    title: string;
    destination: string;
    duration: string;
    month: string;
    price: number;
    groupType: string;
    image: string;
    rating: number;
    seatsLeft: number;
    status: string;
    agent: string;
  };
}

export default function PackageCard({
  trip,
}: PackageCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      
      <div className="relative h-60 w-full">
        <Image
          src={trip.image}
          alt={trip.title}
          fill
          className="object-cover"
        />

        <div className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow">
          {trip.status}
        </div>
      </div>

      <div className="space-y-4 p-5">

        <div>
          <h2 className="text-xl font-bold text-gray-900">
            {trip.title}
          </h2>

          <div className="mt-1 flex items-center gap-1 text-sm text-gray-500">
            <MapPin size={16} />
            <span>{trip.destination}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">

          <div className="flex items-center gap-2">
            <CalendarDays size={16} />
            <span>{trip.duration}</span>
          </div>

          <div className="flex items-center gap-2">
            <Users size={16} />
            <span>{trip.groupType}</span>
          </div>

        </div>

        <div className="flex items-center justify-between">

          <div>
            <p className="text-sm text-gray-500">
              Starting From
            </p>

            <h3 className="text-2xl font-bold text-black">
              ₹{trip.price}
            </h3>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700">
            <Star size={14} fill="currentColor" />
            {trip.rating}
          </div>

        </div>

        <div className="flex items-center justify-between border-t pt-4">

          <div>
            <p className="text-sm font-medium text-gray-700">
              {trip.agent}
            </p>

            <p className="text-xs text-gray-500">
              {trip.seatsLeft} seats left
            </p>
          </div>

          <button className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800">
            View Details
          </button>

        </div>

      </div>
    </div>
  );
}