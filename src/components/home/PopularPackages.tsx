"use client";

import { useState } from "react";
import PackageCard from "../package/PackageCard";
import { packages } from "../../constants/packages";
import PackageFilters from "../filters/PackageFilters";

export default function PopularPackages() {

  const [search, setSearch] = useState("");
  const [budget, setBudget] = useState("");
  const [groupType, setGroupType] = useState("");

  const filteredPackages = packages.filter((trip) => {

    const matchesSearch =
      trip.destination.toLowerCase().includes(search.toLowerCase());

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
        : trip.groupType.toLowerCase() === groupType.toLowerCase();

    return (
      matchesSearch &&
      matchesBudget &&
      matchesGroupType
    );
  });

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">

      <div className="mb-10">
        <h2 className="text-3xl font-bold text-gray-900">
          Explore Travel Packages
        </h2>

        <p className="mt-2 text-gray-600">
          Find trusted stranger and group travel experiences across India.
        </p>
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