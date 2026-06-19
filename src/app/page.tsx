import Link from "next/link";

import Hero from "../components/home/Hero";
import Navbar from "../components/home/Navbar";
import WhyROAMMate from "../components/home/WhyROAMMate";
import HowItWorks from "../components/home/HowItWorks";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhyROAMMate />
      <HowItWorks />

      <section className="bg-blue-600 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Ready to Travel With Verified Hosts?
          </h2>

          <p className="mt-4 text-lg text-blue-100">
            Discover trusted group trips and explore new destinations with
            like-minded travelers.
          </p>

          <Link
            href="/packages"
            className="mt-8 inline-flex items-center rounded-xl bg-white px-8 py-4 text-lg font-semibold text-blue-600 transition hover:scale-105"
          >
            Explore Packages
          </Link>
        </div>
      </section>
    </main>
  );
}