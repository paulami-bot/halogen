import Link from "next/link";
import {
  MapPin,
  CalendarDays,
  Users,
  ShieldCheck,
} from "lucide-react";

interface PackageCardProps {
  trip: any;
}

export default function PackageCard({
  trip,
}: PackageCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      
      <div className="relative flex h-52 items-center justify-center bg-gradient-to-br from-blue-500 to-blue-700">
        
        <div className="absolute left-4 top-4 rounded-full bg-white/20 px-3 py-1 text-sm font-semibold text-white backdrop-blur">
          {trip.destination}
        </div>

        <div className="absolute right-4 top-4 rounded-full bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow">
          ₹{trip.price}
        </div>

        <span className="text-lg font-medium text-blue-100">
          Trip Image Coming Soon
        </span>
      </div>

      <div className="space-y-5 p-6">
        
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {trip.title}
          </h2>

          <div className="mt-2 flex items-center gap-2 text-slate-600">
            <MapPin size={16} />
            <span>{trip.destination}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            Verified Host
          </span>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {trip.groupType}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 rounded-2xl bg-slate-50 p-4">
          
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <CalendarDays size={16} />
            <span>{trip.duration}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-700">
            <Users size={16} />
            <span>{trip.maxGroupSize} People</span>
          </div>

        </div>

        <div>
          <p className="text-sm text-slate-500">
            Travel Month
          </p>

          <p className="font-semibold text-slate-900">
            {trip.month}
          </p>
        </div>

        <div className="rounded-2xl border border-green-100 bg-green-50 p-3">
          <div className="flex items-center gap-2">
            <ShieldCheck
              size={18}
              className="text-green-600"
            />

            <span className="text-sm font-semibold text-green-700">
              Verified ROAM_mate Host
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 pt-4">
          
          <div>
            <p className="font-semibold text-slate-900">
              {trip.host?.name || "Verified Host"}
            </p>

            <p className="text-xs text-slate-500">
              Community Travel Host
            </p>
          </div>

          <Link
            href={`/packages/${trip.id}`}
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            View Details
          </Link>

        </div>
      </div>
    </div>
  );
}