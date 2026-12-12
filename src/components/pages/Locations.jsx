import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Bike, Zap, RotateCcw } from "lucide-react";

const CITIES = [
  {
    name: "Washington, D.C.",
    region: "us",
    regionLabel: "United States",
    fleet: ["E-Scooter", "E-Bike"],
    note: "Commuter corridors, monuments, and neighborhood bike lanes.",
    image:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "San Francisco",
    region: "us",
    regionLabel: "United States",
    fleet: ["E-Scooter", "E-Bike"],
    note: "Waterfront paths, transit hubs, and urban hills.",
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Chicago",
    region: "us",
    regionLabel: "United States",
    fleet: ["E-Scooter"],
    note: "Neighborhood streets and connected bike routes.",
    image: "https://picsum.photos/seed/chicago-city/900/560",
  },
  {
    name: "London",
    region: "europe",
    regionLabel: "Europe",
    fleet: ["E-Bike"],
    note: "Cycleways, rail stations, and central districts.",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Paris",
    region: "europe",
    regionLabel: "Europe",
    fleet: ["E-Bike"],
    note: "Boulevards, parks, and riverfront promenades.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Berlin",
    region: "europe",
    regionLabel: "Europe",
    fleet: ["E-Scooter", "E-Bike"],
    note: "Wide cycle paths and cross-district connections.",
    image:
      "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Sydney",
    region: "apac",
    regionLabel: "Asia-Pacific",
    fleet: ["E-Scooter", "E-Bike"],
    note: "Harbor foreshores, ferries, and local shopping strips.",
    image:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Melbourne",
    region: "apac",
    regionLabel: "Asia-Pacific",
    fleet: ["E-Scooter", "E-Bike"],
    note: "Inner-city trails, parks, and tram connectors.",
    image:
      "https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Seoul",
    region: "apac",
    regionLabel: "Asia-Pacific",
    fleet: ["E-Scooter"],
    note: "Subway transfer points and bustling urban districts.",
    image: "https://picsum.photos/seed/seoul-city/900/560",
  },
];

const REGIONS = [
  { id: "all", label: "All Cities" },
  { id: "us", label: "Our U.S. Cities" },
  { id: "europe", label: "Europe" },
  { id: "apac", label: "Asia-Pacific" },
];

export default function Locations() {
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCities = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return CITIES.filter((city) => {
      const matchesRegion =
        selectedRegion === "all" || city.region === selectedRegion;
      const matchesSearch =
        !normalizedQuery ||
        city.name.toLowerCase().includes(normalizedQuery) ||
        city.regionLabel.toLowerCase().includes(normalizedQuery) ||
        city.note.toLowerCase().includes(normalizedQuery);
      return matchesRegion && matchesSearch;
    });
  }, [selectedRegion, searchQuery]);

  const resetFilters = () => {
    setSelectedRegion("all");
    setSearchQuery("");
  };

  return (
    <div className="bg-white text-[#1A1A1A] antialiased">
      {/* 1. HERO SECTION */}
      <section className="relative h-[60vh] min-h-[440px] w-full overflow-hidden bg-[#1E1E1E]">
        <img
          src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1800&q=80"
          alt="City skyline where shared electric vehicles operate"
          className="h-full w-full object-cover object-center opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/75" />

        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center text-white">
          <span className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
            Locations
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Ride Across 230+ Cities Worldwide
          </h1>
          <p className="mt-4 max-w-2xl text-base text-gray-200 sm:text-lg">
            Find Gen4 e-scooters and e-bikes in neighborhoods, university
            campuses, and transit hubs near you.
          </p>
        </div>
      </section>

      {/* 2. SEARCH, REGION FILTER & CITY GRID */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
            Explore Destinations
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Our Cities
          </h2>
        </div>

        {/* Search Input & Region Filter Pills */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {REGIONS.map((region) => {
              const isActive = selectedRegion === region.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setSelectedRegion(region.id)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#00DD00] text-[#111111]"
                      : "bg-[#F5F5F5] text-[#444444] hover:bg-gray-200"
                  }`}
                >
                  {region.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#666666]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search city or region..."
              aria-label="Search city or region"
              className="w-full rounded-full border border-gray-200 bg-[#F5F5F5] py-2.5 pr-4 pl-10 text-sm text-[#1A1A1A] placeholder-[#666666] focus:border-[#00DD00] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Results Grid or Empty State */}
        {filteredCities.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCities.map((city) => (
              <div
                key={city.name}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-[#F7F7F7] transition hover:-translate-y-1 hover:bg-white hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-gray-200">
                  <img
                    src={city.image}
                    alt={city.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#00b800]">
                      <MapPin className="h-3.5 w-3.5" />
                      {city.regionLabel}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {city.fleet.map((vehicle) => (
                        <span
                          key={vehicle}
                          className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#333333] ring-1 ring-gray-200"
                        >
                          {vehicle === "E-Bike" ? (
                            <Bike className="h-3 w-3 text-[#00b800]" />
                          ) : (
                            <Zap className="h-3 w-3 text-[#00b800]" />
                          )}
                          {vehicle}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-[#1A1A1A]">
                    {city.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#666666]">
                    {city.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl bg-[#F5F5F5] px-6 py-14 text-center">
            <p className="text-base font-semibold text-[#1A1A1A]">
              No matching cities found
            </p>
            <p className="mt-1 text-sm text-[#666666]">
              Try searching for another city or clearing your active filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#00DD00] px-6 py-2.5 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* 3. DARK CITY PARTNERSHIP SECTION */}
      <section className="bg-[#1E1E1E] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-white/10 bg-[#262626] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00]">
                City Partnerships
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Want to Bring Lime to Your City?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-gray-300 sm:text-base">
                We collaborate with municipal leaders, transit agencies, and
                campuses to launch safe, reliable shared electric mobility.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/why-lime"
                className="rounded-full bg-[#00DD00] px-6 py-3 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
              >
                Explore Our Impact
              </Link>
              <Link
                to="/vehicles"
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View Fleet
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
