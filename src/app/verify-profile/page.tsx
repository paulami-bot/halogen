"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/home/Navbar";

export default function VerifyProfilePage() {
  const router = useRouter();

  const [governmentId, setGovernmentId] = useState("");
  const [bio, setBio] = useState("");
  const [experience, setExperience] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleVerification = async () => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        alert("Please login first");
        router.push("/login");
        return;
      }

      const user = JSON.parse(storedUser);

      const res = await fetch("/api/verify-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          governmentId,
          bio,
          experience,
          phoneNumber,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Verification failed");
        return;
      }

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      alert("Host verification completed successfully!");

      router.push("/host-dashboard");
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-100 via-white to-white">
      <Navbar />

      {/* Hero Section */}
      <section
        className="text-white"
        style={{
          background:
            "linear-gradient(90deg, #020617 0%, #0F172A 25%, #1E3A5F 70%, #334155 100%)",
        }}
      >
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 backdrop-blur-sm">
              <span className="text-sm font-medium text-slate-200">
                Host Verification • Trusted Community
              </span>
            </div>

            <h1 className="text-4xl font-extrabold md:text-5xl">
              Verify Your Profile
            </h1>

            <p className="mt-4 text-lg text-slate-300">
              Complete verification and become a trusted ROAM_mate host.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="mx-auto max-w-3xl px-6 py-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Host Information
            </h2>

            <p className="mt-2 text-slate-600">
              Fill in the details below to complete your host verification.
            </p>
          </div>

          <div className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Government ID Number
              </label>

              <input
                type="text"
                value={governmentId}
                onChange={(e) =>
                  setGovernmentId(e.target.value)
                }
                placeholder="Enter your ID number"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Host Bio
              </label>

              <textarea
                value={bio}
                onChange={(e) =>
                  setBio(e.target.value)
                }
                placeholder="Tell travelers about yourself..."
                rows={5}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Hosting Experience
              </label>

              <input
                type="text"
                value={experience}
                onChange={(e) =>
                  setExperience(e.target.value)
                }
                placeholder="e.g. 3 Years Trek Leader"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Phone Number
              </label>

              <input
                type="text"
                value={phoneNumber}
                onChange={(e) =>
                  setPhoneNumber(e.target.value)
                }
                placeholder="Enter your contact number"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
              />
            </div>

            <button
              onClick={handleVerification}
              className="mt-4 w-full rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              Complete Verification
            </button>

          </div>
        </div>
      </section>
    </main>
  );
}