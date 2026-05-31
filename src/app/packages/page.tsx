"use client";

import Navbar from "../../components/home/Navbar";
import PopularPackages from "../../components/home/PopularPackages";

export default function PackagesPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      
      <Navbar />

      <div className="pt-24">
        <PopularPackages />
      </div>

    </main>
  );
}