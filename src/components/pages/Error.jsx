import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Compass, MapPin, HelpCircle } from "lucide-react";

export default function Error() {
  return (
    <div className="flex min-h-[82vh] flex-col justify-between bg-[#1E1E1E] pt-28 pb-16 text-white antialiased">
      {/* Main 404 Center Block */}
      <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
          Error 404
        </span>

        <h1 className="mt-3 text-7xl font-bold tracking-tight text-white sm:text-8xl md:text-9xl">
          4<span className="text-[#00DD00]">0</span>4
        </h1>

        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
          Looks Like You Took a Detour
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-gray-300 sm:text-base">
          The page you’re looking for isn’t in our ride zone. Let’s get you back
          on the right route.
        </p>

        {/* Primary & Secondary Action Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#00DD00] px-7 py-3 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            to="/locations"
            className="rounded-full border border-white/30 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
          >
            Find a City
          </Link>
        </div>
      </section>

      {/* Quick Links Strip */}
      <section className="mx-auto mt-14 w-full max-w-4xl px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            to="/vehicles"
            className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#262626] p-5 transition hover:border-[#00DD00]/50 hover:bg-[#2c2c2c]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00DD00]/15 text-[#00DD00]">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Our Vehicles</p>
              <p className="text-xs text-gray-400">Explore Gen4 fleet</p>
            </div>
          </Link>

          <Link
            to="/locations"
            className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#262626] p-5 transition hover:border-[#00DD00]/50 hover:bg-[#2c2c2c]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00DD00]/15 text-[#00DD00]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Locations</p>
              <p className="text-xs text-gray-400">Browse 230+ cities</p>
            </div>
          </Link>

          <Link
            to="/help"
            className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#262626] p-5 transition hover:border-[#00DD00]/50 hover:bg-[#2c2c2c]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00DD00]/15 text-[#00DD00]">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Help Center</p>
              <p className="text-xs text-gray-400">FAQs & riding guides</p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
