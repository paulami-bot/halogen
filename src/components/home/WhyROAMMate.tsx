export default function WhyROAMMate() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            WHY CHOOSE US
          </span>

          <h2 className="mt-6 text-4xl font-extrabold text-slate-900 md:text-5xl">
            Why ROAM_mate?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Travel with confidence through verified hosts, trusted communities,
            and curated group experiences built around safety.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <div className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
              🛡️
            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              Verified Hosts
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Every host completes identity verification before organizing trips,
              helping travelers join with confidence.
            </p>
          </div>

          <div className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
             🤝

            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              Trusted Community
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Meet like-minded travelers, build new friendships, and explore
              destinations together in a safer environment.
            </p>
          </div>

          <div className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
              🌍
            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              Curated Experiences
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Carefully designed group trips focused on memorable experiences
              rather than generic travel packages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}