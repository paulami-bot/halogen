"use client";

export default function Hero() {
  return (
    <section className="relative flex min-h-[60vh] items-center overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/images/himachal.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Navy Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(2,6,23,0.95) 0%, rgba(15,23,42,0.92) 30%, rgba(30,58,95,0.80) 70%, rgba(51,65,85,0.65) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="max-w-4xl">
          
          <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/10 px-5 py-2 backdrop-blur-sm">
            <span className="text-sm font-medium text-slate-200">
              Verified Hosts • Trusted Stranger Travel
            </span>
          </div>

          <h1 className="text-5xl font-extrabold leading-tight text-white md:text-7xl">
            Travel With
            <span className="block text-slate-300">
              Verified Hosts
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Join curated group trips hosted by verified travelers and
            explore India safely with like-minded people.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            
            <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-sm">
              <p className="text-sm text-slate-400">
                Verified Hosts
              </p>
              <p className="text-lg font-bold text-white">
                Trusted
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-sm">
              <p className="text-sm text-slate-400">
                Group Travel
              </p>
              <p className="text-lg font-bold text-white">
                Curated
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-sm">
              <p className="text-sm text-slate-400">
                Community
              </p>
              <p className="text-lg font-bold text-white">
                Safety First
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}