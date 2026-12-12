import React, { useMemo, useState } from "react";
import {
  Search,
  Clock,
  ArrowUpRight,
  X,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";

const ARTICLES = [
  {
    id: "net-zero-progress-2026",
    category: "Sustainability",
    title:
      "With Our Industry-Leading Net-Zero Target Validated, Our Hard Work Continues",
    excerpt:
      "How renewable energy operations, swappable battery logistics, and low-carbon hardware manufacturing are accelerating our 2030 climate roadmap.",
    content: [
      "Shared electric mobility is already one of the cleanest ways to move across dense urban neighborhoods—and we are pushing every part of our supply chain to go even further.",
      "By transitioning field charging hubs to renewable electricity and designing Gen4 vehicles with modular, repairable parts, we extend vehicle lifespans while cutting lifecycle emissions per mile.",
      "Every trip taken on a Lime e-bike or e-scooter instead of a single-occupancy car brings cities closer to cleaner air and quieter streets.",
    ],
    date: "November 24, 2026",
    readTime: "5 min read",
    featured: true,
    image: "https://picsum.photos/seed/lime-sustainability-hero/1200/720",
  },
  {
    id: "hero-of-the-month-respire",
    category: "Community",
    title:
      "Hero of the Month: Respire — Empowering Youth Cycling & Clean Streets",
    excerpt:
      "Meet the local grassroots team teaching safe urban riding skills and advocating for protected bike lanes in underserved neighborhoods.",
    content: [
      "Through our Lime Hero program, we spotlight community organizations working every day to make city streets safer and more welcoming for everyone.",
      "This month, Respire hosted free weekend workshops helping young riders build confidence on two wheels while partnering with local schools on safer drop-off zones.",
      "Riders can round up their fare in the Lime app anytime to directly support local community partners like Respire.",
    ],
    date: "November 14, 2026",
    readTime: "4 min read",
    featured: false,
    image: "https://picsum.photos/seed/lime-community-hero/900/560",
  },
  {
    id: "gen4-swappable-battery-tech",
    category: "Product",
    title:
      "Inside the Gen4 Architecture: Why Swappable Batteries Change City Operations",
    excerpt:
      "A closer look at how interchangeable battery packs keep more vehicles charged, reduce service van trips, and boost street reliability.",
    content: [
      "When our Gen4 E-Scooter and Gen4 E-Bike share the exact same swappable battery pack, street operations become dramatically simpler and cleaner.",
      "Instead of transporting entire vehicles back to a warehouse for charging, field teams swap depleted packs on the spot using electric cargo bikes and low-emission vans.",
      "The result is higher vehicle availability during peak morning and evening commutes.",
    ],
    date: "November 02, 2026",
    readTime: "4 min read",
    featured: false,
    image: "https://picsum.photos/seed/lime-gen4-product/900/560",
  },
  {
    id: "first-last-mile-transit",
    category: "Policy",
    title:
      "Bridging the First and Last Mile: How Micromobility Boosts Public Transit",
    excerpt:
      "New rider survey data shows nearly half of weekday Lime trips connect directly to train stations, subway stops, or bus corridors.",
    content: [
      "Public transit works best when getting to and from the station is effortless. Across major metro areas, riders consistently use e-bikes and scooters to cover the 1-to-2 mile gap between home and rail lines.",
      "By placing designated parking corrals right outside transit hubs, cities reduce station car parking demand and make car-free commuting practical.",
      "We continue to share anonymized trip insights with municipal planners to help prioritize new protected bike infrastructure.",
    ],
    date: "October 22, 2026",
    readTime: "6 min read",
    featured: false,
    image: "https://picsum.photos/seed/lime-transit-policy/900/560",
  },
  {
    id: "smarter-sidewalk-parking",
    category: "Product",
    title: "Smarter Parking Guidance: Keeping Sidewalks Clear for Pedestrians",
    excerpt:
      "How in-app end-of-trip photo checks, mandatory parking zones, and kickstand improvements keep sidewalks tidy.",
    content: [
      "Good micromobility starts with respectful parking. Our latest in-app parking flow guides riders toward designated corrals and bike racks before ending a ride.",
      "Combined with improved dual-leg kickstands on Gen4 hardware, vehicles stay upright and neatly aligned out of pedestrian pathways.",
      "Clear sidewalks ensure cities stay accessible for parents with strollers, wheelchair users, and pedestrians of all ages.",
    ],
    date: "October 11, 2026",
    readTime: "3 min read",
    featured: false,
    image: "https://picsum.photos/seed/lime-parking-tech/900/560",
  },
  {
    id: "lime-access-milestone",
    category: "Community",
    title:
      "Expanding Lime Access: Affordable Electric Rides for Every Commuter",
    excerpt:
      "How discounted ride plans and cash-payment options are opening clean transportation to more workers and students.",
    content: [
      "Transportation costs shouldn't stand between people and job opportunities, classes, or healthcare appointments.",
      "Lime Access provides deeply discounted rides for qualifying riders enrolled in local transit or community assistance programs.",
      "Together with city partners, we are continuously simplifying sign-ups so eligible residents can start riding in minutes.",
    ],
    date: "September 28, 2026",
    readTime: "4 min read",
    featured: false,
    image: "https://picsum.photos/seed/lime-access-community/900/560",
  },
];

const CATEGORIES = ["All", "Sustainability", "Community", "Product", "Policy"];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const featuredArticle = useMemo(
    () => ARTICLES.find((a) => a.featured) || ARTICLES[0],
    [],
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="bg-white text-[#1A1A1A] antialiased">
      {/* 1. HEADER & FEATURED ARTICLE HERO */}
      <section className="bg-[#1E1E1E] pt-28 pb-20 text-white lg:pt-32 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
              Lime Times Blog
            </span>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Stories, Updates & Urban Mobility
            </h1>
            <p className="mt-4 text-sm text-gray-300 sm:text-base">
              News on sustainability, Gen4 product engineering, city policy, and
              the communities moving green worldwide.
            </p>
          </div>

          {/* Featured Story Card */}
          <div className="mt-14 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-white/10 bg-[#262626] p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-black/30">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#00DD00]/15 px-3 py-1 text-xs font-semibold text-[#00DD00]">
                  Featured • {featuredArticle.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-gray-400">
                  <Clock className="h-3.5 w-3.5" />
                  {featuredArticle.readTime}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold leading-snug text-white sm:text-3xl">
                {featuredArticle.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                {featuredArticle.excerpt}
              </p>
              <p className="mt-4 text-xs text-gray-400">
                {featuredArticle.date}
              </p>

              <button
                type="button"
                onClick={() => setActiveArticle(featuredArticle)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#00DD00] px-6 py-3 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
              >
                Read Story
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTER BAR & ARTICLE GRID */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-24">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#00DD00] text-[#111111]"
                      : "bg-[#F5F5F5] text-[#444444] hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#666666]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search articles"
              className="w-full rounded-full border border-gray-200 bg-[#F5F5F5] py-2.5 pr-4 pl-10 text-sm text-[#1A1A1A] placeholder-[#666666] focus:border-[#00DD00] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-gray-100 bg-[#F7F7F7] transition hover:-translate-y-1 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-gray-200">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#00b800]">
                        {article.category}
                      </span>
                      <span className="text-[#666666]">{article.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-semibold leading-snug text-[#1A1A1A] group-hover:text-[#00a800]">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#666666]">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-200/70 px-6 py-4 text-xs text-[#666666]">
                  <span>{article.date}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1A1A1A] group-hover:text-[#00b800]">
                    Read More
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl bg-[#F5F5F5] px-6 py-14 text-center">
            <p className="text-base font-semibold text-[#1A1A1A]">
              No matching articles found
            </p>
            <p className="mt-1 text-sm text-[#666666]">
              Try clearing your search or selecting a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#00DD00] px-6 py-2.5 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* 3. DARK NEWSLETTER SUBSCRIPTION SECTION (#1E1E1E) */}
      <section className="bg-[#1E1E1E] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#00DD00] sm:text-sm">
            Stay Updated
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Subscribe to Lime Times
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-300 sm:text-base">
            Get the latest city launches, sustainability reports, and product
            updates delivered straight to your inbox.
          </p>

          {subscribed ? (
            <div className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-[#262626] px-6 py-3 text-sm font-medium text-[#00DD00]">
              <CheckCircle2 className="h-4 w-4" />
              You’re subscribed to Lime Times!
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="w-full flex-1 rounded-full border border-white/15 bg-[#262626] px-5 py-3 text-sm text-white placeholder-gray-400 focus:border-[#00DD00] focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-[#00DD00] px-7 py-3 text-sm font-semibold text-[#111111] transition hover:bg-[#00c400]"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 4. ARTICLE READER MODAL */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F5] text-[#1A1A1A] transition hover:bg-gray-200"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-xs font-semibold uppercase tracking-widest text-[#00b800]">
              {activeArticle.category}
            </span>
            <h3 className="mt-2 pr-8 text-2xl font-semibold leading-snug text-[#1A1A1A] sm:text-3xl">
              {activeArticle.title}
            </h3>
            <p className="mt-2 text-xs text-[#666666]">
              {activeArticle.date} • {activeArticle.readTime}
            </p>

            <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-xl bg-gray-100">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#333333] sm:text-base">
              {activeArticle.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
