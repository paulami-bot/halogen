import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/">
          <h1 className="text-2xl font-extrabold tracking-wide text-black">
            ROAM_mate
          </h1>
        </Link>

        {/* Navigation */}
        <nav className="hidden gap-8 md:flex">
          <Link
            href="/about"
            className="text-sm font-medium text-gray-700 hover:text-black"
          >
            About
          </Link>

          <Link
            href="/become-host"
            className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white  hover:text-brown"
          >
            Become Host
          </Link>
        </nav>

        {/* Auth Buttons */}
        <div className="flex gap-3">
          <Link
            href="/login"
            className="rounded-lg border border-black px-4 py-2 text-sm font-medium text-black hover:bg-gray-100"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Sign Up
          </Link>
        </div>

      </div>
    </header>
  );
}