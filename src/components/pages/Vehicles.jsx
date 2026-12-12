import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  BatteryCharging,
  Gauge,
  Shield,
  Smartphone,
  CheckCircle2,
} from "lucide-react";

const VEHICLES = {
  scooter: {
    id: "scooter",
    eyebrow: "Gen4 Fleet",
    name: "Gen4 E-Scooter",
    tagline: "Agile, stable, and built for quick everyday city trips.",
    description:
      "Designed from the ground up for urban streets and bike lanes, the Gen4 E-Scooter combines a low center of gravity, dual hand brakes, and a swappable battery for dependable daily rides.",
    image:
      "https://images.unsplash.com/photo-1620802051782-725fa33db067?auto=format&fit=crop&w=1200&q=80",
    quickSpecs: [
      {
        label: "Powertrain",
        value: "Swappable Battery",
        icon: BatteryCharging,
      },
      { label: "Braking", value: "Dual Hand Brakes", icon: Shield },
      { label: "Ride Control", value: "Smooth Throttle", icon: Gauge },
      { label: "App Sync", value: "QR Unlock & Map", icon: Smartphone },
    ],
    features: [
      "Low-step deck and balanced stance for intuitive handling",
      "Bright integrated front headlight and rear brake light",
      "Weather-resistant chassis engineered for all-season city operations",
      "In-app parking guidance to keep sidewalks clear",
    ],
  },
  bike: {
    id: "bike",
    eyebrow: "Gen4 Fleet",
    name: "Gen4 E-Bike",
    tagline: "Effortless pedal assist with cargo space for longer commutes.",
    description:
      "Ideal for hills, longer routes, and carrying a backpack or bag, the Gen4 E-Bike pairs smooth electric pedal assist with a convenient front basket and adjustable seating.",
    image:
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1200&q=80",
    quickSpecs: [
      { label: "Assist Mode", value: "Electric Pedal Assist", icon: Gauge },
      { label: "Battery", value: "Swappable Pack", icon: BatteryCharging },
      { label: "Stopping", value: "Responsive Brakes", icon: Shield },
      { label: "App Sync", value: "Instant Scan Unlock", icon: Smartphone },
    ],
    features: [
      "Front cargo basket for everyday bags and errands",
      "Quick-adjust seat height to fit a wide range of riders",
      "Full fenders and chain guard to protect clothing",
      "Consistent electric boost up inclines without heavy effort",
    ],
  },
};

const COMPARISON_ROWS = [
  {
    spec: "Best For",
    scooter: "Quick hops & bike lanes",
    bike: "Longer trips, hills & bags",
  },
  {
    spec: "Propulsion",
    scooter: "Thumb throttle electric",
    bike: "Electric pedal assist",
  },
  {
    spec: "Cargo Space",
    scooter: "Compact rider deck",
    bike: "Integrated front basket",
  },
  {
    spec: "Battery System",
    scooter: "Swappable battery",
    bike: "Swappable battery",
  },
  {
    spec: "Visibility",
    scooter: "Front & rear lights",
    bike: "Front & rear lights + reflectors",
  },
];

const RIDE_STEPS = [
  {
    step: "01",
    title: "Locate",
    description:
      "Open the Lime app to find a nearby Gen4 E-Scooter or E-Bike on the live map.",
  },
  {
    step: "02",
    title: "Scan & Unlock",
    description:
      "Scan the QR code on the handlebar or frame to unlock and start your ride.",
  },
  {
    step: "03",
    title: "Ride & Park Smart",
    description:
      "Follow local traffic rules and bike lanes, then park neatly out of pedestrian walkways.",
  },
];

export default function Vehicles() {
  const [selectedModel, setSelectedModel] = useState("scooter");
  const activeVehicle = VEHICLES[selectedModel];

  return (
    <div className="bg-white text-[#1A1A1A] antialiased">
      {/* 1. HERO SECTION */}
      <section className="relative h-[64vh] min-h-[460px] w-full overflow-hidden bg-[#1E1E1E]">
        <img
          src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1800&q=80"
          alt="Electric vehicle riding along a green urban street"
          className="h-full w-full object-cover object-center opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/75" />

        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center text-white">
          <span className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
            Our Vehicles
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Discover the Gen4 Fleet
          </h1>
          <p className="mt-5 max-w-2xl text-base text-gray-200 sm:text-lg">
            Purpose-built electric scooters and e-bikes engineered for
            durability, comfort, and seamless city travel.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#fleet-showcase"
              className="rounded-full bg-[#00DD00] px-7 py-3 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
            >
              Compare Models
            </a>
            <Link
              to="/locations"
              className="rounded-full border border-white/40 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Find Vehicles Near You
            </Link>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE GEN4 SHOWCASE */}
      <section
        id="fleet-showcase"
        className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
            Gen4 Lineup
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Choose Your Ride
          </h2>
        </div>

        {/* Model Selector Pills */}
        <div className="mt-8 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setSelectedModel("scooter")}
            className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
              selectedModel === "scooter"
                ? "bg-[#00DD00] text-[#111111]"
                : "bg-[#F5F5F5] text-[#444444] hover:bg-gray-200"
            }`}
          >
            Gen4 E-Scooter
          </button>
          <button
            type="button"
            onClick={() => setSelectedModel("bike")}
            className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
              selectedModel === "bike"
                ? "bg-[#00DD00] text-[#111111]"
                : "bg-[#F5F5F5] text-[#444444] hover:bg-gray-200"
            }`}
          >
            Gen4 E-Bike
          </button>
        </div>

        {/* Active Vehicle Card */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 rounded-2xl bg-[#F5F5F5] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-white p-4">
              <img
                src={activeVehicle.image}
                alt={activeVehicle.name}
                className="h-[340px] w-full rounded-xl object-cover sm:h-[380px]"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00b800]">
              {activeVehicle.eyebrow}
            </span>
            <h3 className="mt-1 text-3xl font-semibold tracking-tight text-[#1A1A1A]">
              {activeVehicle.name}
            </h3>
            <p className="mt-2 text-base font-medium text-[#333333]">
              {activeVehicle.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#666666]">
              {activeVehicle.description}
            </p>

            {/* Quick Spec Mini-Grid */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {activeVehicle.quickSpecs.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-xl bg-white p-3.5">
                    <div className="flex items-center gap-2 text-xs text-[#666666]">
                      <Icon className="h-4 w-4 text-[#00b800]" />
                      <span>{item.label}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#1A1A1A]">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Key Highlights */}
            <ul className="mt-6 space-y-2.5">
              {activeVehicle.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-[#333333]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00b800]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. SIDE-BY-SIDE COMPARISON TABLE */}
      <section className="bg-[#F5F5F5] py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-12">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
              Side by Side
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
              E-Scooter vs. E-Bike
            </h2>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-[#1A1A1A]">
                  <th className="px-6 py-4 font-semibold">Feature</th>
                  <th className="px-6 py-4 font-semibold">Gen4 E-Scooter</th>
                  <th className="px-6 py-4 font-semibold">Gen4 E-Bike</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.spec} className="hover:bg-gray-50/70">
                    <td className="px-6 py-4 font-medium text-[#1A1A1A]">
                      {row.spec}
                    </td>
                    <td className="px-6 py-4 text-[#555555]">{row.scooter}</td>
                    <td className="px-6 py-4 text-[#555555]">{row.bike}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. HOW TO RIDE (Dark Charcoal #1E1E1E Band) */}
      <section className="bg-[#1E1E1E] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
              The App
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              How to Ride
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {RIDE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#262626] p-8"
              >
                <span className="text-sm font-bold text-[#00DD00]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
