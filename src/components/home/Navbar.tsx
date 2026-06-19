"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
export default function Navbar() {
  const pathname = usePathname();
  const[user, setUser] = useState<{
  id: string;
  name: string;
  email: string;
  isHost: boolean;
  isVerifiedHost: boolean;
} | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        <Link href="/">
          <h1 className="text-2xl font-extrabold tracking-wide text-white">
            ROAM_mate
          </h1>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
  {!user && (
    <>
      <Link
        href="/about"
        className="text-sm font-medium text-slate-300 transition hover:text-white"
      >
        About
      </Link>

      <Link
        href="/become-host"
        className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Become Host
      </Link>
    </>
  )}

  {user && !user.isHost && (
    <>
      <Link
  href="/packages"
  className={`text-sm font-medium transition hover:text-white ${
    pathname.startsWith("/packages")
      ? "text-blue-400"
      : "text-slate-300"
  }`}
>
  Explore Packages
</Link>

      <Link
  href="/traveler-dashboard"
  className={`text-sm font-medium transition hover:text-white ${
    pathname.startsWith("/traveler-dashboard")
      ? "text-blue-400"
      : "text-slate-300"
  }`}
>
  Traveler Dashboard
</Link>

      <Link
        href="/become-host"
        className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Become Host
      </Link>
    </>
  )}

  {user && user.isHost && (
    <>
      <Link
  href="/packages"
  className={`text-sm font-medium transition hover:text-white ${
    pathname.startsWith("/packages")
      ? "text-blue-400"
      : "text-slate-300"
  }`}
>
  Explore Packages
</Link>

      <Link
  href="/host-dashboard"
  className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
    pathname.startsWith("/host-dashboard")
      ? "bg-blue-700 text-white"
      : "bg-blue-600 text-white hover:bg-blue-700"
  }`}
>
  Host Dashboard
</Link>
    </>
  )}
</nav>

        {user ? (
          <div className="flex items-center gap-4">
            <span className="font-medium text-slate-200">
              Hi, {user.name}
            </span>

            <button
              onClick={handleLogout}
              className="rounded-xl border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-400 hover:text-white"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-3">
            <Link
              href="/login"
              className="rounded-xl border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-400 hover:text-white"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}