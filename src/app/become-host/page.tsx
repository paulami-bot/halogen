import Link from "next/link";

export default function BecomeHostPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Hero Section */}
      <section
        className="relative flex min-h-[60vh] items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/meghalaya.jpg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white">
          <h1 className="text-5xl font-extrabold md:text-6xl">
            Become a Host
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-200">
            Share unforgettable travel experiences, build your travel
            community, and earn by hosting curated group trips across India.
          </p>

          <div className="mt-10">
            <Link href="/host-onboarding">
              <button className="rounded-xl bg-white px-8 py-4 font-semibold text-black transition hover:bg-gray-200">
                Start Hosting
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Host Section */}
      <section className="bg-slate-50 py-20">

        <div className="mx-auto max-w-6xl px-6">

          <h2 className="mb-14 text-center text-4xl font-bold">
            Why Host With ROAM_mate?
          </h2>

          <div className="grid gap-8 md:grid-cols-2">

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="mb-4 text-4xl">💰</div>

              <h3 className="mb-3 text-2xl font-bold">
                Earn From Your Expertise
              </h3>

              <p className="text-gray-600">
                Create and manage trips while earning from your travel
                knowledge and local expertise.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="mb-4 text-4xl">🌍</div>

              <h3 className="mb-3 text-2xl font-bold">
                Build a Community
              </h3>

              <p className="text-gray-600">
                Connect travelers and create memorable group experiences
                across India.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="mb-4 text-4xl">🛡️</div>

              <h3 className="mb-3 text-2xl font-bold">
                Trusted Platform
              </h3>

              <p className="text-gray-600">
                Verification systems and reviews help build trust among
                travelers and hosts.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="mb-4 text-4xl">📋</div>

              <h3 className="mb-3 text-2xl font-bold">
                Manage Everything
              </h3>

              <p className="text-gray-600">
                Handle trips, bookings, reviews and schedules from one
                dashboard.
              </p>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}