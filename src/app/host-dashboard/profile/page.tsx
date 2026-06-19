"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DashboardSidebar from "../../../components/dashboard/DashboardSidebar";

export default function HostProfilePage() {
    const [profile, setProfile] = useState<any>(null);

  
    const [editing, setEditing] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [bio, setBio] = useState("");
    const [experience, setExperience] = useState("");
useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      window.location.href = "/login";
      return;
    }

    const user = JSON.parse(storedUser);

    if (!user.isVerifiedHost) {
      window.location.href = "/verify-profile";
      return;
    }

    fetch(`/api/profile?userId=${user.id}`)
      .then((res) => res.json())
      .then((data) => {
  setProfile(data);

  setPhoneNumber(
    data.hostProfile?.phoneNumber || ""
  );

  setBio(
    data.hostProfile?.bio || ""
  );

  setExperience(
    data.hostProfile?.experience || ""
  );
});
  }, []);
  const handleSaveProfile = async () => {
  try {
    const storedUser =
      localStorage.getItem("user");

    if (!storedUser) return;

    const user = JSON.parse(storedUser);

    const res = await fetch(
      "/api/profile",
      {
        method: "PATCH",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          phoneNumber,
          bio,
          experience,
        }),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      alert(
        data.error ||
          "Failed to update profile"
      );
      return;
    }

    setProfile({
      ...profile,
      hostProfile: {
        ...profile.hostProfile,
        phoneNumber,
        bio,
        experience,
      },
    });

    setEditing(false);

    alert(
      "Profile updated successfully"
    );
  } catch (error) {
    console.error(error);

    alert(
      "Failed to update profile"
    );
  }
};

  if (!profile) {
    return (
      <main className="flex min-h-screen bg-slate-100">
        <DashboardSidebar />

        <section className="flex-1 p-8">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            Loading profile...
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen bg-slate-100">
      <DashboardSidebar />

      <section className="flex-1">
        {/* HERO */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-700 px-6 py-12 text-white md:px-10">
          <div className="max-w-6xl">
  <Link
    href="/host-dashboard"
    className="mb-6 inline-block text-blue-300 hover:text-blue-200"
  >
    ← Back to Dashboard
  </Link>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-300">
              ROAM_mate Host Portal
            </p>

            <h1 className="mb-4 text-4xl font-bold md:text-5xl">
              Host Profile
            </h1>

            <p className="max-w-2xl text-slate-300">
              Your verified host identity helps travelers build trust and
              confidently join your community-driven travel experiences.
            </p>
          </div>
        </div>

        <div className="p-6 md:p-10">
          {/* PROFILE HEADER */}
          <div className="mb-8 rounded-3xl bg-white p-8 shadow-sm">
            <div className="flex flex-col gap-6 md:flex-row md:items-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-600 text-3xl font-bold text-white">
                {profile.name?.charAt(0)?.toUpperCase() || "H"}
              </div>

              <div className="flex-1">
                <h2 className="text-3xl font-bold text-slate-900">
                  {profile.name}
                </h2>

                <p className="mt-2 text-slate-500">
                  {profile.email}
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                    ✓ Verified Host
                  </span>

                  <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                    Community Leader
                  </span>
                </div>
              </div>

              <button
  onClick={() =>
    setEditing(!editing)
  }
  className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
>
  {editing
    ? "Cancel"
    : "Edit Profile"}
</button>
            </div>
          </div>

          {/* STATS */}
          <div className="mb-8 grid gap-6 md:grid-cols-4">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">
                Account Type
              </p>

              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                {profile.isHost ? "Host" : "Traveler"}
              </h3>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">
                Verification
              </p>

              <h3 className="mt-2 text-2xl font-bold text-green-600">
                Verified
              </h3>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">
                Trips Completed
              </p>

              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                {profile.hostProfile?.tripsCompleted || 0}
              </h3>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">
                Reputation Score
              </p>

              <h3 className="mt-2 text-2xl font-bold text-blue-600">
                --
              </h3>
            </div>
          </div>

          {/* DETAILS */}
          <div className="grid gap-8 lg:grid-cols-2">
            {/* PERSONAL INFO */}
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h2 className="mb-6 text-2xl font-bold text-slate-900">
                Personal Information
              </h2>

              <div className="space-y-5">
                <div>
                  <p className="text-sm text-slate-500">
                    Full Name
                  </p>

                  <p className="mt-1 font-medium text-slate-900">
                    {profile.name}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Email Address
                  </p>

                  <p className="mt-1 font-medium text-slate-900">
                    {profile.email}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Phone Number
                  </p>

                  {editing ? (
  <input
    value={phoneNumber}
    onChange={(e) =>
      setPhoneNumber(
        e.target.value
      )
    }
    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-2"
  />
) : (
  <p className="mt-1 font-medium text-slate-900">
    {profile.hostProfile
      ?.phoneNumber ||
      "Not Available"}
  </p>
)}
                </div>
              </div>
            </div>

            {/* HOST INFO */}
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h2 className="mb-6 text-2xl font-bold text-slate-900">
                Host Credentials
              </h2>

              <div className="space-y-5">
                <div>
                  <p className="text-sm text-slate-500">
                    Host Status
                  </p>

                  <p className="mt-1 font-medium text-slate-900">
                    {profile.isHost
                      ? "Verified Host"
                      : "Traveler"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Verification Status
                  </p>

                  <p className="mt-1 font-medium text-green-600">
                    Approved
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Experience
                  </p>

                  {editing ? (
  <input
    value={experience}
    onChange={(e) =>
      setExperience(e.target.value)
    }
    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-2"
  />
) : (
  <p className="mt-1 font-medium text-slate-900">
    {profile.hostProfile?.experience ||
      "No experience added"}
  </p>
)}
                </div>
              </div>
            </div>
          </div>

          {/* BIO */}
          <div className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">
              About Me
            </h2>

            {editing ? (
  <textarea
    rows={6}
    value={bio}
    onChange={(e) =>
      setBio(
        e.target.value
      )
    }
    className="w-full rounded-xl border border-slate-300 p-4"
  />
) : (
  <p className="leading-8 text-slate-600">
    {profile.hostProfile?.bio ||
      "No bio available yet."}
  </p>
)}
          </div>
          {editing && (
  <div className="mt-8">
    <button
      onClick={handleSaveProfile}
      className="rounded-xl bg-green-600 px-8 py-3 font-semibold text-white hover:bg-green-700"
    >
      Save Changes
    </button>
  </div>
)}

          {/* TRUST SECTION */}
          <div className="mt-8 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-700 p-8 text-white">
            <h2 className="mb-3 text-2xl font-bold">
              Trusted Host Program
            </h2>

            <p className="max-w-3xl text-slate-300">
              Verified hosts are the foundation of the ROAM_mate
              community. Your verified profile helps travelers feel
              confident joining experiences and building meaningful
              connections through safe stranger travel.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}