import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Compass,
  Wrench,
  CreditCard,
  ShieldAlert,
  ChevronDown,
  RotateCcw,
  Smartphone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const HELP_CATEGORIES = [
  {
    id: "getting-started",
    title: "Getting Started",
    description: "Download the app, scan to unlock, and start your first ride.",
    icon: Compass,
  },
  {
    id: "ride-issues",
    title: "Trouble With Your Ride",
    description: "QR scan tips, ending a trip, or reporting a vehicle.",
    icon: Wrench,
  },
  {
    id: "account-payment",
    title: "Account & Payment",
    description: "Ride pricing, card holds, receipts, and passes.",
    icon: CreditCard,
  },
  {
    id: "safety-legal",
    title: "Safety & Legal",
    description: "Safe riding habits, bike lanes, and parking rules.",
    icon: ShieldAlert,
  },
];

const FAQS = [
  {
    id: "how-to-start",
    category: "getting-started",
    categoryLabel: "Getting Started",
    keywords: ["app", "unlock", "scan", "start", "map", "qr code"],
    question: "How do I start a ride on a Lime e-scooter or e-bike?",
    answer:
      "Open the Lime app, locate a nearby e-scooter or e-bike on the map, and tap Scan to Ride. Scan the QR code on the handlebar—or enter the vehicle plate number—to unlock and go.",
  },
  {
    id: "how-to-ride",
    category: "getting-started",
    categoryLabel: "Getting Started",
    keywords: ["helmet", "throttle", "pedal assist", "brakes", "ride"],
    question: "How do I ride safely on city streets?",
    answer:
      "Wear a fitted helmet, check the brakes before setting off, and follow local traffic rules and bike lanes. E-scooters use a gentle push-off and throttle, while e-bikes provide smooth electric pedal assist.",
  },
  {
    id: "end-ride-charges",
    category: "ride-issues",
    categoryLabel: "Trouble With Your Ride",
    keywords: ["end ride", "parking", "active trip", "photo", "connection"],
    question: "How do I end my ride and park properly?",
    answer:
      "Park neatly out of pedestrian walkways—ideally in a designated parking zone shown on the map—then tap End Ride in the app and complete the end-of-trip photo step if prompted.",
  },
  {
    id: "qr-unreadable",
    category: "ride-issues",
    categoryLabel: "Trouble With Your Ride",
    keywords: ["qr code", "scan", "plate", "flashlight", "vehicle issue"],
    question: "What if the QR code won't scan or a vehicle needs attention?",
    answer:
      "Turn on the flashlight in low light or enter the vehicle's plate number manually. If a vehicle has an issue, pick another nearby ride and report it in the app so our local team can check it.",
  },
  {
    id: "pricing-holds",
    category: "account-payment",
    categoryLabel: "Account & Payment",
    keywords: ["price", "rates", "hold", "card", "billing", "receipt", "pass"],
    question: "How do ride rates, holds, and receipts work?",
    answer:
      "Tap any vehicle on the app map to see local unlock and per-minute rates. A temporary authorization hold may appear at the start of a trip and clear once the ride ends; past receipts are available in your ride history.",
  },
  {
    id: "helmet-zones",
    category: "safety-legal",
    categoryLabel: "Safety & Legal",
    keywords: ["zones", "slow zone", "no parking", "rules", "city"],
    question: "Where can I ride and park in my city?",
    answer:
      "Rules vary by city and neighborhood. Always check the in-app map for bike lanes, slow-ride areas, no-ride zones, and required parking spots before and after your trip.",
  },
];

export default function Help() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openFaqId, setOpenFaqId] = useState("how-to-start");

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQS.filter((item) => {
      const matchesCat =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory((prev) => (prev === categoryId ? "all" : categoryId));
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
  };

  return (
    <div className="bg-white text-[#1A1A1A] antialiased">
      {/* 1. DARK SEARCH HERO (#1E1E1E) */}
      <section className="bg-[#1E1E1E] pt-28 pb-20 text-white lg:pt-32 lg:pb-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
            Help
          </span>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            How Can We Help You?
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-gray-300 sm:text-base">
            Quick answers on starting a ride, parking, billing, and safety.
          </p>

          <div className="relative mx-auto mt-8 max-w-xl">
            <Search className="pointer-events-none absolute top-1/2 left-5 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 'QR code', 'parking', 'receipt', 'helmet'..."
              aria-label="Search help articles"
              className="w-full rounded-full border border-white/15 bg-[#262626] py-3.5 pr-5 pl-13 text-sm text-white placeholder-gray-400 focus:border-[#00DD00] focus:outline-none sm:text-base"
            />
          </div>

          {(searchQuery.trim() || selectedCategory !== "all") && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-gray-300">
              <span>
                Showing {filteredFaqs.length}{" "}
                {filteredFaqs.length === 1 ? "result" : "results"}
              </span>
              <a
                href="#faq-list"
                className="font-semibold text-[#00DD00] hover:underline"
              >
                Jump to answers
              </a>
            </div>
          )}
        </div>
      </section>

      {/* 2. CATEGORY CARDS */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HELP_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.id)}
                className={`rounded-2xl border p-6 text-left transition ${
                  isSelected
                    ? "border-[#00DD00] bg-white shadow-md"
                    : "border-gray-100 bg-[#F5F5F5] hover:bg-white hover:shadow-sm"
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00DD00]/15 text-[#00b800]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-semibold text-[#1A1A1A]">
                  {cat.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#666666]">
                  {cat.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. FAQ ACCORDION (#F5F5F5 BAND) */}
      <section id="faq-list" className="bg-[#F5F5F5] py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
                FAQs
              </span>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight text-[#1A1A1A]">
                Common Questions
              </h2>
            </div>

            {(selectedCategory !== "all" || searchQuery.trim()) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#1A1A1A] shadow-xs transition hover:bg-gray-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Filter
              </button>
            )}
          </div>

          {filteredFaqs.length > 0 ? (
            <div className="mt-10 space-y-4">
              {filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl bg-white shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <div>
                        <span className="text-xs font-semibold text-[#00b800]">
                          {faq.categoryLabel}
                        </span>
                        <h3 className="mt-1 text-base font-semibold text-[#1A1A1A] sm:text-lg">
                          {faq.question}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#666666] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#00b800]" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-gray-100 px-6 pt-4 pb-6 text-sm leading-relaxed text-[#555555] sm:text-base">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl bg-white px-6 py-12 text-center">
              <p className="text-base font-semibold text-[#1A1A1A]">
                No matching answers found
              </p>
              <p className="mt-1 text-sm text-[#666666]">
                Try another term like &ldquo;parking&rdquo;, &ldquo;QR
                code&rdquo;, or &ldquo;helmet&rdquo;.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#00DD00] px-6 py-2.5 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
              >
                <RotateCcw className="h-4 w-4" />
                Show All Questions
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. DARK RESOURCE CARDS (#1E1E1E BAND) */}
      <section className="bg-[#1E1E1E] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
              More Resources
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Ride With Confidence
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#262626] p-8">
              <Smartphone className="h-6 w-6 text-[#00DD00]" />
              <h3 className="mt-4 text-xl font-semibold text-white">
                In-App Ride Help
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                Manage active rides, view trip history, and report a vehicle
                directly inside the Lime mobile app.
              </p>
              <Link
                to="/vehicles"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#00DD00] hover:underline"
              >
                See How to Ride
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#262626] p-8">
              <MapPin className="h-6 w-6 text-[#00DD00]" />
              <h3 className="mt-4 text-xl font-semibold text-white">
                Local City Rules
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                Parking zones, speed limits, and helmet guidelines vary across
                cities where Lime operates.
              </p>
              <Link
                to="/locations"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#00DD00] hover:underline"
              >
                Explore Cities
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#262626] p-8">
              <ShieldAlert className="h-6 w-6 text-[#00DD00]" />
              <h3 className="mt-4 text-xl font-semibold text-white">
                Safety & Community
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                Learn more about our safety standards, sustainability goals, and
                rider access programs.
              </p>
              <Link
                to="/why-lime"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#00DD00] hover:underline"
              >
                Why Lime
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
