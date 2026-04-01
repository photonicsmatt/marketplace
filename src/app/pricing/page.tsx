import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exhibitor Packages - Photonics Marketplace",
  description:
    "Compare Base, Plus, and Premium exhibitor packages. Showcase your products to 270,000+ photonics professionals.",
};

const features = [
  { name: "SEO Keywords", base: "20", plus: "20", premium: "30" },
  { name: "Product Uploads", base: "20", plus: "30", premium: "40" },
  { name: "Premier Products", base: "0", plus: "1", premium: "2" },
  {
    name: "Technical Papers or Videos",
    base: "10",
    plus: "15",
    premium: "20",
  },
  { name: "Job Postings", base: "2", plus: "3", premium: "5" },
  {
    name: "Monthly Statistics Report",
    base: "Yes",
    plus: "Yes",
    premium: "Yes",
  },
  {
    name: "Buyers' Guide Supplier Categories",
    base: "20",
    plus: "20",
    premium: "30",
  },
  {
    name: "Premier Supplier Categories",
    base: "1",
    plus: "2",
    premium: "3",
  },
  {
    name: "Social Media Integration",
    base: "Yes",
    plus: "Yes",
    premium: "Yes",
  },
  {
    name: "Ad & 4C Logo in Print Edition",
    base: "1/3 Page",
    plus: "1/2 Page",
    premium: "Full Page",
  },
];

const tiers = [
  {
    name: "Base",
    price: "$7,645",
    description:
      "Essential visibility for companies entering the photonics marketplace.",
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Plus",
    price: "$8,905",
    description:
      "Enhanced presence with more uploads, categories, and a larger print ad.",
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Premium",
    price: "$10,975",
    description:
      "Maximum exposure with premier placement, full-page print ad, and top-tier limits.",
    cta: "Get Started",
    highlight: true,
  },
];

export default function PricingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy-dark to-navy py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Exhibitor Packages
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Choose the package that fits your marketing goals. All packages
            include monthly statistics, social media integration, and a listing
            in our print edition.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl p-8 flex flex-col ${
                  tier.highlight
                    ? "bg-navy text-white shadow-2xl ring-4 ring-cyan/30 scale-105"
                    : "bg-white text-foreground shadow-lg border border-border"
                }`}
              >
                {tier.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-cyan text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <h2
                  className={`text-xl font-bold ${
                    tier.highlight ? "text-cyan-light" : "text-navy"
                  }`}
                >
                  {tier.name}
                </h2>
                <div className="mt-4">
                  <span
                    className={`text-4xl font-bold ${
                      tier.highlight ? "text-white" : "text-navy"
                    }`}
                  >
                    {tier.price}
                  </span>
                  <span
                    className={`text-sm ${
                      tier.highlight ? "text-gray-300" : "text-gray-500"
                    }`}
                  >
                    /year
                  </span>
                </div>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    tier.highlight ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {tier.description}
                </p>
                <Link
                  href={`/signup?package=${tier.name.toLowerCase()}`}
                  className={`mt-8 inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-colors ${
                    tier.highlight
                      ? "bg-cyan text-white hover:bg-cyan-light"
                      : "bg-navy text-white hover:bg-navy-dark"
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-navy text-center mb-10">
            Package Comparison
          </h2>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-hidden rounded-xl border border-border">
            <table className="w-full">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="text-left px-6 py-4 font-semibold text-sm">
                    Feature
                  </th>
                  <th className="text-center px-6 py-4 font-semibold text-sm">
                    Base
                  </th>
                  <th className="text-center px-6 py-4 font-semibold text-sm">
                    Plus
                  </th>
                  <th className="text-center px-6 py-4 font-semibold text-sm bg-cyan">
                    Premium
                  </th>
                </tr>
              </thead>
              <tbody>
                {features.map((feat, i) => (
                  <tr
                    key={feat.name}
                    className={i % 2 === 0 ? "bg-muted" : "bg-white"}
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-700">
                      {feat.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-center text-gray-600">
                      {feat.base}
                    </td>
                    <td className="px-6 py-4 text-sm text-center text-gray-600">
                      {feat.plus}
                    </td>
                    <td className="px-6 py-4 text-sm text-center font-semibold text-navy">
                      {feat.premium}
                    </td>
                  </tr>
                ))}
                <tr className="bg-navy text-white">
                  <td className="px-6 py-4 text-sm font-bold">Rate</td>
                  <td className="px-6 py-4 text-sm text-center font-bold">
                    $7,645
                  </td>
                  <td className="px-6 py-4 text-sm text-center font-bold">
                    $8,905
                  </td>
                  <td className="px-6 py-4 text-sm text-center font-bold bg-cyan">
                    $10,975
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-6">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-xl p-6 border-2 ${
                  tier.highlight
                    ? "border-navy bg-navy/5"
                    : "border-border bg-white"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-navy">{tier.name}</h3>
                  <span className="text-xl font-bold text-navy">
                    {tier.price}
                  </span>
                </div>
                <dl className="space-y-2">
                  {features.map((feat) => {
                    const value =
                      tier.name === "Base"
                        ? feat.base
                        : tier.name === "Plus"
                        ? feat.plus
                        : feat.premium;
                    return (
                      <div
                        key={feat.name}
                        className="flex justify-between text-sm py-1 border-b border-border"
                      >
                        <dt className="text-gray-600">{feat.name}</dt>
                        <dd className="font-medium text-gray-900">{value}</dd>
                      </div>
                    );
                  })}
                </dl>
                <Link
                  href={`/signup?package=${tier.name.toLowerCase()}`}
                  className="mt-6 block text-center rounded-lg bg-navy text-white px-6 py-3 text-sm font-semibold hover:bg-navy-dark transition-colors"
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-navy to-navy-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to Grow Your Visibility?
          </h2>
          <p className="mt-4 text-gray-300">
            Join thousands of photonics companies reaching engineers and buyers
            worldwide.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-cyan px-10 py-4 text-lg font-semibold text-white hover:bg-cyan-light transition-colors shadow-lg shadow-cyan/25"
          >
            Start Your Listing
          </Link>
        </div>
      </section>
    </div>
  );
}
