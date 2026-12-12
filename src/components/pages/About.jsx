import React from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  Zap,
  Users,
  Leaf,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const IMPACT_STATS = [
  {
    value: "1B+",
    label: "Lifetime Rides",
    detail: "Connecting communities to transit and daily essentials worldwide.",
  },
  {
    value: "230+",
    label: "Cities Worldwide",
    detail: "Operating across nearly 30 countries on five continents.",
  },
  {
    value: "105M+",
    label: "Global Riders",
    detail: "Replacing short car trips with clean, shared electric mobility.",
  },
  {
    value: "2030",
    label: "Net-Zero Target",
    detail: "Validated science-based climate goals powering every fleet.",
  },
];

const SHARED_VALUES = [
  {
    title: "Obsess About the Ride",
    description:
      "We engineer intuitive hardware and reliable operations to deliver the safest, smoothest trip on city streets.",
    icon: Zap,
  },
  {
    title: "Think Like a Local",
    description:
      "Every city is unique. We partner directly with local governments and communities to tailor transit solutions.",
    icon: Globe,
  },
  {
    title: "Do What’s Right for Our Planet",
    description:
      "From swappable batteries to 100% renewable fleet charging, sustainability guides every operational decision.",
    icon: Leaf,
  },
  {
    title: "Champion Equity & Access",
    description:
      "Through programs like Lime Access and Lime Assist, we make affordable micromobility available to everyone.",
    icon: Users,
  },
  {
    title: "Set the Highest Standards",
    description:
      "Diligent field maintenance and custom Gen4 vehicle engineering keep our fleets dependable every single day.",
    icon: ShieldCheck,
  },
  {
    title: "See Clearly, With Optimism",
    description:
      "We reimagine urban spaces built for people rather than cars—creating cleaner air and quieter neighborhoods.",
    icon: ArrowUpRight,
  },
];

const LATEST_NEWS = [
  {
    category: "Sustainability",
    title: "The Road to Carbon-Free: Inside Lime’s 2026 Sustainability Report",
    date: "November 19, 2026",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80",
    slug: "/blog",
  },
  {
    category: "Cities Spotlight",
    title:
      "How Austin and Dallas Led Week Without Driving in Their Communities",
    date: "October 29, 2026",
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80",
    slug: "/blog",
  },
  {
    category: "Press",
    title: "A New Chapter for Shared Micromobility in San Francisco",
    date: "October 21, 2026",
    image:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=900&q=80",
    slug: "/blog",
  },
];

export default function About() {
  return (
    <div className="bg-white text-[#1A1A1A] antialiased">
      {/* 1. HERO SECTION (Matches Home Page full-bleed dark-overlay aesthetic) */}
      <section className="relative h-[72vh] min-h-[520px] w-full overflow-hidden bg-[#1E1E1E]">
        <img
          src="https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1800&q=80"
          alt="Rider commuting through a green city street on an electric bike"
          className="h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-black/70" />

        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center text-white">
          <span className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
            About Us
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Urban Mobility for a Sustainable Future
          </h1>
          <p className="mt-5 max-w-2xl text-base text-gray-200 sm:text-lg">
            We are building a future where urban transportation is shared,
            affordable, and carbon-free—helping cities move cleaner and smarter.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/vehicles"
              className="rounded-full bg-[#00DD00] px-7 py-3 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
            >
              Explore Our Vehicles
            </Link>
            <Link
              to="/locations"
              className="rounded-full border border-white/40 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Find Your City
            </Link>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE & WHAT WE DO (Split 2-Column Editorial Layout) */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
              Who We Are
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
              Connecting People to Places Without the Car Keys
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#555555]">
              Lime is the world’s largest shared electric vehicle company.
              Founded in 2017 in San Francisco, we provide convenient, reliable
              short-term rentals of electric bikes and scooters across more than
              230 cities worldwide.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#555555]">
              With an average trip distance of just 1.2 miles, our vehicles
              bridge the first- and last-mile gap to public transit, reduce
              urban congestion, and cut carbon emissions on everyday journeys.
            </p>

            <div className="mt-8 flex flex-wrap gap-8 border-t border-gray-200 pt-8">
              <div>
                <p className="text-2xl font-semibold text-[#1A1A1A]">2017</p>
                <p className="mt-1 text-xs text-[#666666]">Founded in SF</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#1A1A1A]">1.2 mi</p>
                <p className="mt-1 text-xs text-[#666666]">
                  Average Trip Length
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#1A1A1A]">100%</p>
                <p className="mt-1 text-xs text-[#666666]">Electric Fleet</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-[#F5F5F5]">
              <img
                src="https://images.unsplash.com/photo-1620802051782-725fa33db067?auto=format&fit=crop&w=1100&q=80"
                alt="Electric scooters lined up neatly along a city bike lane"
                className="h-[420px] w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. GLOBAL IMPACT METRICS (Soft Gray #F5F5F5 Section matching Home Page) */}
      <section className="bg-[#F5F5F5] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
              Our Impact
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
              Moving Cities Forward at Scale
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-4xl font-bold tracking-tight text-[#00DD00]">
                  {stat.value}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-[#1A1A1A]">
                  {stat.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR SHARED VALUES (Clean 3-Column Card Grid on White) */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
            Our Culture
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Our Shared Values
          </h2>
          <p className="mt-3 text-sm text-[#666666] sm:text-base">
            The principles guiding how we design hardware, partner with cities,
            and serve riders every day.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SHARED_VALUES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-[#F7F7F7] p-8 transition hover:border-[#00DD00]/50 hover:bg-white hover:shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00DD00]/15 text-[#00b800]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#1A1A1A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#666666]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. LATEST NEWS & PRESS (Dark Charcoal #1E1E1E Band matching Home Page News Section) */}
      <section className="bg-[#1E1E1E] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
              Newsroom
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Our Latest News
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {LATEST_NEWS.map((article) => (
              <Link
                key={article.title}
                to={article.slug}
                className="group block overflow-hidden rounded-2xl bg-[#262626] transition hover:-translate-y-1"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-[#00DD00]">
                    {article.category}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-white group-hover:text-[#00DD00]">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-xs text-gray-400">{article.date}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Careers CTA Banner inside Dark Band */}
          <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-[#262626] px-8 py-10 text-center sm:flex-row sm:text-left">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00]">
                Join Us
              </span>
              <h3 className="mt-1 text-2xl font-semibold text-white">
                Help Us Build the Future of Urban Transit
              </h3>
              <p className="mt-1 text-sm text-gray-300">
                Explore open roles across engineering, operations, policy, and
                design worldwide.
              </p>
            </div>
            <Link
              to="/why-lime"
              className="shrink-0 rounded-full bg-[#00DD00] px-7 py-3 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
            >
              Why Lime
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
