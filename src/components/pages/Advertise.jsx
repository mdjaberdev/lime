import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Megaphone,
  Smartphone,
  MapPin,
  BarChart3,
  CheckCircle2,
} from "lucide-react";

const REACH_STATS = [
  {
    value: "105M+",
    label: "Global Riders",
    detail: "High-frequency urban commuters, students, and city explorers.",
  },
  {
    value: "230+",
    label: "Active Cities",
    detail: "Targeted placements across dense neighborhoods and transit hubs.",
  },
  {
    value: "1.2 mi",
    label: "Average Trip",
    detail: "Repeated daily visibility along bike lanes and downtown streets.",
  },
  {
    value: "100%",
    label: "Electric & Visible",
    detail:
      "Distinctive green hardware and in-app touchpoints riders see daily.",
  },
];

const AD_FORMATS = [
  {
    id: "fleet",
    title: "Fleet & Street Branding",
    tag: "Out-of-Home",
    description:
      "Put your brand on high-visibility city streets with co-branded campaigns, street-level activations, and neighborhood promotions.",
    perks: [
      "Eye-level urban visibility along active corridors",
      "Ideal for local launches, events, and retail openings",
      "Geotargeted to specific city zones or campuses",
    ],
    icon: MapPin,
  },
  {
    id: "in-app",
    title: "In-App Ride Moments",
    tag: "Digital Media",
    description:
      "Connect with riders right before, during, or after their trip inside the Lime mobile app with contextual offers and promotions.",
    perks: [
      "Reach users actively moving through the city",
      "Promote ride credits, promo codes, or partner perks",
      "Measurable engagement and campaign performance",
    ],
    icon: Smartphone,
  },
  {
    id: "city-takeover",
    title: "City & Event Campaigns",
    tag: "Experiential",
    description:
      "Pair street presence with rider incentives for festivals, conferences, seasonal pushes, and citywide brand moments.",
    perks: [
      "Coordinated messaging across physical and digital touchpoints",
      "Custom timing around peak events and weekends",
      "Dedicated campaign planning support",
    ],
    icon: Megaphone,
  },
];

export default function Advertise() {
  const [selectedFormat, setSelectedFormat] = useState("fleet");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    city: "",
    format: "Fleet & Street Branding",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleFormatSelect = (formatTitle, id) => {
    setSelectedFormat(id);
    setFormData((prev) => ({ ...prev, format: formatTitle }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white text-[#1A1A1A] antialiased">
      {/* 1. HERO SECTION */}
      <section className="relative h-[64vh] min-h-[460px] w-full overflow-hidden bg-[#1E1E1E]">
        <img
          src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1800&q=80"
          alt="Bustling urban streets and city skyline for brand advertising"
          className="h-full w-full object-cover object-center opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/75" />

        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center text-white">
          <span className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
            Advertise With Lime
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Reach Riders Where the City Moves
          </h1>
          <p className="mt-5 max-w-2xl text-base text-gray-200 sm:text-lg">
            Partner with Lime to connect your brand with active urban riders
            through high-impact street and in-app experiences.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#ad-inquiry"
              className="rounded-full bg-[#00DD00] px-7 py-3 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
            >
              Start a Campaign
            </a>
            <Link
              to="/locations"
              className="rounded-full border border-white/40 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              See Available Cities
            </Link>
          </div>
        </div>
      </section>

      {/* 2. AUDIENCE REACH METRICS */}
      <section className="bg-[#F5F5F5] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
              Audience & Scale
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
              Everyday Attention Across City Streets
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REACH_STATS.map((stat) => (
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

      {/* 3. ADVERTISING FORMATS */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
            Solutions
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Campaign Formats
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {AD_FORMATS.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedFormat === item.id;
            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-2xl border p-8 transition ${
                  isSelected
                    ? "border-[#00DD00] bg-white shadow-md"
                    : "border-gray-100 bg-[#F7F7F7] hover:bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00DD00]/15 text-[#00b800]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-semibold text-[#00b800]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[#1A1A1A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#666666]">
                    {item.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {item.perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-start gap-2.5 text-sm text-[#333333]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00b800]" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#ad-inquiry"
                  onClick={() => handleFormatSelect(item.title, item.id)}
                  className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[#00DD00] px-5 py-2.5 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
                >
                  Select {item.tag}
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. DARK PARTNER INQUIRY SECTION (#1E1E1E) */}
      <section
        id="ad-inquiry"
        className="bg-[#1E1E1E] py-20 text-white lg:py-24"
      >
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
              <BarChart3 className="h-4 w-4" />
              Partner Inquiry
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Let’s Plan Your Campaign
            </h2>
            <p className="mt-3 text-sm text-gray-300 sm:text-base">
              Share your target cities and goals to receive campaign options.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-[#262626] p-6 sm:p-10">
            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#00DD00]" />
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  Inquiry Received
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-gray-300">
                  Thanks{formData.name ? `, ${formData.name}` : ""}. Your
                  request for{" "}
                  <span className="text-white">{formData.format}</span> is ready
                  for follow-up.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      company: "",
                      city: "",
                      format: "Fleet & Street Branding",
                      message: "",
                    });
                  }}
                  className="mt-6 rounded-full bg-[#00DD00] px-6 py-2.5 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Alex Rivera"
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#1E1E1E] px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-[#00DD00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300">
                      Work Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@company.com"
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#1E1E1E] px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-[#00DD00] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300">
                      Brand / Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Brand Name"
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#1E1E1E] px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-[#00DD00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300">
                      Target City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. San Francisco, London"
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#1E1E1E] px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-[#00DD00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300">
                      Format
                    </label>
                    <select
                      name="format"
                      value={formData.format}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#1E1E1E] px-4 py-3 text-sm text-white focus:border-[#00DD00] focus:outline-none"
                    >
                      <option value="Fleet & Street Branding">
                        Fleet & Street Branding
                      </option>
                      <option value="In-App Ride Moments">
                        In-App Ride Moments
                      </option>
                      <option value="City & Event Campaigns">
                        City & Event Campaigns
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300">
                    Campaign Details
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your timeline, goals, or promotion..."
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#1E1E1E] px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-[#00DD00] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#00DD00] px-7 py-3.5 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400] sm:w-auto"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
