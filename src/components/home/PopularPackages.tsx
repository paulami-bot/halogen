"use client";

import { useEffect, useState } from "react";
import PackageCard from "../package/PackageCard";
import PackageFilters from "../filters/PackageFilters";

export default function PopularPackages() {
  const [packages, setPackages] = useState<any[]>([]);

  const [search, setSearch] = useState("");
  const [budget, setBudget] = useState("");
  const [groupType, setGroupType] = useState("");

  useEffect(() => {
    fetch("/api/trips")
      .then((res) => res.json())
      .then((data) => {
        setPackages(data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const filteredPackages = packages.filter((trip) => {
    const matchesSearch =
      trip.destination
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchesBudget =
      budget === ""
        ? true
        : budget === "under5000"
        ? trip.price < 5000
        : budget === "5000to10000"
        ? trip.price >= 5000 && trip.price <= 10000
        : trip.price > 10000;

    const matchesGroupType =
      groupType === ""
        ? true
        : trip.groupType
            ?.toLowerCase()
            .includes(groupType.toLowerCase());

    return (
      matchesSearch &&
      matchesBudget &&
      matchesGroupType
    );
  });

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">

      <div className="mb-10 grid gap-4 md:grid-cols-3">
  <div className="rounded-2xl bg-white p-6 shadow-lg border border-blue-100">
    <p className="text-sm font-medium text-slate-500">
      Verified Hosts
    </p>
    <h3 className="mt-2 text-3xl font-bold text-blue-600">
      {packages.length}+
    </h3>
  </div>

  <div className="rounded-2xl bg-white p-6 shadow-lg border border-blue-100">
    <p className="text-sm font-medium text-slate-500">
      Active Trips
    </p>
    <h3 className="mt-2 text-3xl font-bold text-blue-600">
      {packages.length}
    </h3>
  </div>

  <div className="rounded-2xl bg-white p-6 shadow-lg border border-blue-100">
    <p className="text-sm font-medium text-slate-500">
      Travel Community
    </p>
    <h3 className="mt-2 text-3xl font-bold text-blue-600">
      Trusted
    </h3>
  </div>
</div>

      <PackageFilters
        search={search}
        setSearch={setSearch}
        budget={budget}
        setBudget={setBudget}
        groupType={groupType}
        setGroupType={setGroupType}
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {filteredPackages.length === 0 && (
          <div className="rounded-xl bg-white p-6 shadow">
            No packages found.
          </div>
        )}

        {filteredPackages.map((trip) => (
          <PackageCard
            key={trip.id}
            trip={trip}
          />
        ))}

      </div>

    </section>
  );
}