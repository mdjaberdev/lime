import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Leaf,
  Users,
  CheckCircle2,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

const PILLARS = {
  safety: {
    eyebrow: "Safety First",
    title: "Built for Confident, Everyday Rides",
    description:
      "Every Gen4 vehicle is engineered with stability, visibility, and rider protection in mind—backed by in-app guidance and responsible parking tools.",
    highlights: [
      "Dual hand brakes and low-center-of-gravity frames for controlled stopping and balance",
      "Automatic front and rear LED lighting plus reflective side accents for low-light visibility",
      "In-app safe riding tips, helmet reminders, and designated parking zone guidance",
    ],
    image:
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1200&q=80",
  },
  sustainability: {
    eyebrow: "Sustainability",
    title: "Zero Tailpipe Emissions & Net-Zero Ambition",
    description:
      "Shared electric mobility replaces short car trips, cuts neighborhood noise, and lowers urban carbon emissions across every city we serve.",
    highlights: [
      "Swappable battery architecture reduces field van mileage and extends battery lifespan",
      "100% electric fleet with science-based climate targets toward net-zero operations",
      "Designed to connect riders directly to buses, trains, and ferries for car-free commutes",
    ],
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80",
  },
  community: {
    eyebrow: "Community & Access",
    title: "Inclusive Transit for Every Neighborhood",
    description:
      "Clean mobility should be accessible to everyone—whether commuting to work, heading to class, or supporting local community programs.",
    highlights: [
      "Lime Access offers discounted rides for eligible low-income riders and transit pass holders",
      "Lime Hero supports first responders, healthcare workers, and community volunteers",
      "Local city partnerships fund bike lanes, parking corrals, and rider education events",
    ],
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80",
  },
};

const PROGRAMS = [
  {
    name: "Lime Access",
    tag: "Affordable Mobility",
    summary:
      "Discounted pricing for riders enrolled in qualifying local or national assistance programs so cost is never a barrier to getting around.",
    icon: HeartHandshake,
  },
  {
    name: "Lime Hero",
    tag: "Community Support",
    summary:
      "Free or discounted ride credits for community heroes, healthcare staff, and local partners stepping up during emergencies and civic initiatives.",
    icon: ShieldCheck,
  },
  {
    name: "Lime Assist",
    tag: "Adaptive & Safe Riding",
    summary:
      "Resources and support programs aimed at making micro-mobility welcoming, clear, and accessible across diverse rider needs.",
    icon: Sparkles,
  },
];

const STORIES = [
  {
    category: "Sustainability",
    title:
      "How Shared E-Bikes & Scooters Help Cut Short Car Trips in Dense Cities",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1620802051782-725fa33db067?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Safety",
    title: "Smart Parking & Bike-Lane Etiquette: Tips for Smooth City Rides",
    readTime: "3 min read",
    image:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=900&q=80",
  },
  {
    category: "Community",
    title:
      "Partnering With Local Transit Agencies on First- and Last-Mile Connections",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=80",
  },
];

export default function WhyLime() {
  const [activeTab, setActiveTab] = useState("safety");
  const currentPillar = PILLARS[activeTab];

  return (
    <div className="bg-white text-[#1A1A1A] antialiased">
      {/* 1. HERO SECTION */}
      <section className="relative h-[68vh] min-h-[480px] w-full overflow-hidden bg-[#1E1E1E]">
        <img
          src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1800&q=80"
          alt="City skyline and streets served by shared electric mobility"
          className="h-full w-full object-cover object-center opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/75" />

        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center text-white">
          <span className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
            Why Lime
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Safety, Sustainability, and Community First
          </h1>
          <p className="mt-5 max-w-2xl text-base text-gray-200 sm:text-lg">
            Discover why millions of riders choose Lime for cleaner air, safer
            streets, and connected neighborhoods every day.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/vehicles"
              className="rounded-full bg-[#00DD00] px-7 py-3 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
            >
              See Gen4 Vehicles
            </Link>
            <Link
              to="/locations"
              className="rounded-full border border-white/40 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Browse Cities
            </Link>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE CORE PILLARS (Safety / Sustainability / Community) */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
            Our Core Principles
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            How We Ride Differently
          </h2>
        </div>

        {/* Tab Switcher */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {[
            { id: "safety", label: "Safety", icon: ShieldCheck },
            { id: "sustainability", label: "Sustainability", icon: Leaf },
            { id: "community", label: "Community", icon: Users },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#00DD00] text-[#111111]"
                    : "bg-[#F5F5F5] text-[#444444] hover:bg-gray-200"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Pillar Content */}
        <div className="mt-12 grid grid-cols-1 items-center gap-12 rounded-2xl bg-[#F5F5F5] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00b800]">
              {currentPillar.eyebrow}
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#1A1A1A] sm:text-3xl">
              {currentPillar.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#555555] sm:text-base">
              {currentPillar.description}
            </p>

            <ul className="mt-6 space-y-3">
              {currentPillar.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-[#333333]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00b800]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-white">
              <img
                src={currentPillar.image}
                alt={currentPillar.title}
                className="h-[340px] w-full object-cover sm:h-[380px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. EQUITY & ACCESS PROGRAMS */}
      <section className="border-t border-gray-100 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
              Programs
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
              Supporting Riders Across Every City
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROGRAMS.map((program) => {
              const Icon = program.icon;
              return (
                <div
                  key={program.name}
                  className="rounded-2xl bg-[#F5F5F5] p-8 transition hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00DD00]/15 text-[#00b800]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-xs font-semibold text-[#00b800]">
                    {program.tag}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-[#1A1A1A]">
                    {program.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#666666]">
                    {program.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DARK EDITORIAL SECTION (Matches Dark News Band on Home Page) */}
      <section className="bg-[#1E1E1E] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
              In The News
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Stories From Our Mission
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {STORIES.map((story) => (
              <Link
                key={story.title}
                to="/blog"
                className="group block overflow-hidden rounded-2xl bg-[#262626] transition hover:-translate-y-1"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-[#00DD00]">
                    {story.category}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-white group-hover:text-[#00DD00]">
                    {story.title}
                  </h3>
                  <p className="mt-3 text-xs text-gray-400">{story.readTime}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
