import Link from "next/link";

const productCategories = [
  { name: "Camera/Imaging Equipment", pct: 50 },
  { name: "Detectors/Sensors", pct: 52 },
  { name: "Displays/LEDs/Other Light Sources", pct: 23 },
  { name: "Laser Accessories", pct: 36 },
  { name: "Lasers/Laser Systems", pct: 45 },
  { name: "Mfg. Equipment for Photonic Components", pct: 19 },
  { name: "Optical and Fiber Optic Components", pct: 52 },
  { name: "Position/Vibration Isolation Equipment", pct: 20 },
  { name: "Test/Measurement/Analysis Equipment", pct: 38 },
];

const notableCompanies = [
  "Airbus Defence and Space",
  "Amazon",
  "Ansys",
  "Applied Materials GmbH",
  "ASML",
  "BAE Systems",
  "Bosch",
  "Broadcom Inc.",
  "Coherent",
  "Collins Aerospace",
  "Edmund Optics",
  "Elbit Systems of America",
  "Garmin International",
  "Google",
  "Hamamatsu Photonics",
  "Intuitive Surgical",
  "IPG Photonics",
  "Jenoptik",
  "KEYENCE",
  "KLA",
  "Leonardo",
  "MKS Instruments",
  "Northrop Grumman",
  "Novanta",
  "onsemi",
  "Renishaw",
  "SCHOTT",
  "SICK AG",
  "STM",
  "Sumitomo Electric Industries",
  "Synopsys",
  "Thales Alenia Space",
  "The Aerospace Corporation",
  "Thorlabs",
  "TRUMPF Photonics",
  "U.S. Navy",
];

const visitorSectors = [
  {
    title: "Semiconductor & Electronics",
    companies: "ASML, Applied Materials, Lam Research, Intel, AMD, Texas Instruments, Broadcom, NVIDIA, Infineon, STMicroelectronics, Analog Devices, Cadence, Synopsys",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
  },
  {
    title: "Defense & Aerospace",
    companies: "Lockheed Martin, Northrop Grumman, Boeing, L3Harris, Raytheon, RTX, Collins Aerospace, Leonardo, Thales, SAIC, SpacX, NASA",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Life Sciences & Pharma",
    companies: "Medtronic, Boston Scientific, Stryker, Roche, Abbott, Merck, Pfizer, Novartis, GSK, AstraZeneca, Genentech, Amgen",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: "Optics, Photonics & Test",
    companies: "Corning, ZEISS Group, Agilent, Yokogawa",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    title: "Tech",
    companies: "Google, Amazon, Meta",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Research & Academic",
    companies: "Harvard, Cornell, Yale, Oxford, Carnegie CMU, Georgia Tech, Columbia University",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-navy via-navy-dark to-navy overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-cyan-light rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight animate-fade-in-up">
              Put Your Products in Front of{" "}
              <span className="text-cyan-light">270,000+</span> Photonics
              Professionals
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-300 leading-relaxed animate-fade-in-up-delay-1">
              The Photonics Marketplace is the industry&apos;s premier online
              directory, connecting your products with engineers, buyers, and
              decision-makers from companies like ASML, Lockheed Martin, Google,
              and thousands more.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-in-up-delay-2">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center rounded-lg bg-cyan px-8 py-4 text-lg font-semibold text-white hover:bg-cyan-light transition-colors shadow-lg shadow-cyan/25"
              >
                Start Advertising Today
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white/30 px-8 py-4 text-lg font-semibold text-white hover:bg-white/10 transition-colors"
              >
                View Packages
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in-up-delay-3">
            {[
              { value: "270K+", label: "Annual Visitors" },
              { value: "39,795", label: "Companies in March 2026" },
              { value: "140", label: "Countries Represented" },
              { value: "52%", label: "Buy Detectors & Sensors" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-cyan-light">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-muted border-b border-border py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500 mb-4 font-medium uppercase tracking-wider">
            Trusted by visitors from leading organizations
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-medium text-gray-700">
            {[
              "ASML",
              "Lockheed Martin",
              "Google",
              "Boeing",
              "Intel",
              "Medtronic",
              "Northrop Grumman",
              "Thorlabs",
              "ZEISS",
              "Harvard",
            ].map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Audience Profile */}
      <section id="audience" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy">
              Your Audience Is Already Here
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Our users actively buy and recommend products across the full
              photonics spectrum. Here&apos;s what they&apos;re looking for.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {productCategories.map((cat) => (
              <div
                key={cat.name}
                className="flex items-center justify-between p-4 rounded-lg bg-muted hover:bg-gray-100 transition-colors"
              >
                <span className="text-sm font-medium text-gray-700">
                  {cat.name}
                </span>
                <div className="flex items-center gap-3 ml-4">
                  <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan rounded-full"
                      style={{ width: `${cat.pct}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-navy w-10 text-right">
                    {cat.pct}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visitor Report */}
      <section id="stats" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-cyan uppercase tracking-wider">
              March 2026 Visitor Report
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-navy">
              39,795 Companies From 140 Countries
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Decision-makers from every major industry sector visit the
              Photonics Marketplace every month.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visitorSectors.map((sector) => (
              <div
                key={sector.title}
                className="bg-white rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-cyan">{sector.icon}</div>
                  <h3 className="font-bold text-navy">{sector.title}</h3>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {sector.companies}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registered Users */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy">
              Reach Registered Users From
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Top companies across defense, tech, photonics, and life sciences.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {notableCompanies.map((company) => (
              <div
                key={company}
                className="px-4 py-3 bg-muted rounded-lg text-sm font-medium text-gray-700 text-center hover:bg-gray-100 transition-colors"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <svg
            className="w-12 h-12 mx-auto text-cyan/40 mb-6"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609L9.978 5.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
          </svg>
          <blockquote className="text-lg md:text-xl text-gray-200 leading-relaxed">
            &ldquo;Advertising in the Photonics Marketplace has significantly
            increased our visibility among key industry players, giving us the
            chance to meet engineers and buyers from all the optical industry
            and leading to enhanced brand recognition and a notable uptick in
            high-quality leads. Our presence in the Photonics Marketplace is
            surely going to last in the next years to come.&rdquo;
          </blockquote>
          <div className="mt-8">
            <p className="font-semibold text-white">Tecnottica Consonni srl</p>
          </div>
        </div>
      </section>

      {/* Pricing Preview + CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-navy">
            Exhibitor Packages Starting at $7,645
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from three tiers designed to fit your marketing goals.
            Every package includes SEO keywords, product uploads, monthly
            statistics, social media integration, and a print edition listing.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { name: "Base", price: "$7,645", highlight: false },
              { name: "Plus", price: "$8,905", highlight: false },
              { name: "Premium", price: "$10,975", highlight: true },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`rounded-xl p-6 border-2 ${
                  tier.highlight
                    ? "border-navy bg-navy text-white shadow-xl scale-105"
                    : "border-border bg-white text-foreground"
                }`}
              >
                <h3
                  className={`text-lg font-bold ${
                    tier.highlight ? "text-cyan-light" : "text-navy"
                  }`}
                >
                  {tier.name}
                </h3>
                <div
                  className={`mt-2 text-3xl font-bold ${
                    tier.highlight ? "text-white" : "text-navy"
                  }`}
                >
                  {tier.price}
                </div>
                <p
                  className={`mt-1 text-sm ${
                    tier.highlight ? "text-gray-300" : "text-gray-500"
                  }`}
                >
                  per year
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-lg border-2 border-navy px-8 py-3 text-lg font-semibold text-navy hover:bg-navy hover:text-white transition-colors"
            >
              Compare Packages
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-lg bg-cyan px-8 py-3 text-lg font-semibold text-white hover:bg-cyan-light transition-colors"
            >
              Sign Up Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
