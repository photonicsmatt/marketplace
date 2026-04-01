"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

const packages = [
  {
    id: "base",
    name: "Base",
    price: 7645,
    priceFormatted: "$7,645",
    features: [
      "20 SEO Keywords",
      "20 Product Uploads",
      "10 Technical Papers/Videos",
      "2 Job Postings",
      "20 Buyers' Guide Categories",
      "1 Premier Supplier Category",
      "1/3 Page Print Ad",
    ],
  },
  {
    id: "plus",
    name: "Plus",
    price: 8905,
    priceFormatted: "$8,905",
    features: [
      "20 SEO Keywords",
      "30 Product Uploads",
      "1 Premier Product",
      "15 Technical Papers/Videos",
      "3 Job Postings",
      "20 Buyers' Guide Categories",
      "2 Premier Supplier Categories",
      "1/2 Page Print Ad",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 10975,
    priceFormatted: "$10,975",
    features: [
      "30 SEO Keywords",
      "40 Product Uploads",
      "2 Premier Products",
      "20 Technical Papers/Videos",
      "5 Job Postings",
      "30 Buyers' Guide Categories",
      "3 Premier Supplier Categories",
      "Full Page Print Ad",
    ],
  },
];

function SignupForm() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("package") || "premium";

  const [selectedPackage, setSelectedPackage] = useState(preselected);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    companyName: "",
    website: "",
    contactName: "",
    email: "",
    phone: "",
    jobTitle: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const pkg = packages.find((p) => p.id === selectedPackage) || packages[2];

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center max-w-lg mx-auto px-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-navy">
            Thank You for Your Order!
          </h2>
          <p className="mt-4 text-gray-600">
            We&apos;ve received your <strong>{pkg.name}</strong> package signup.
            A member of our team will contact you within 1 business day to
            finalize your listing and get you started.
          </p>
          <p className="mt-6 text-sm text-gray-500">
            A confirmation email has been sent to{" "}
            <strong>{formData.email}</strong>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy-dark to-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Sign Up as an Exhibitor
          </h1>
          <p className="mt-3 text-gray-300 max-w-xl mx-auto">
            Complete the form below to start showcasing your products to
            270,000+ photonics professionals.
          </p>
        </div>
      </section>

      {/* Progress Steps */}
      <div className="bg-white border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-center gap-2">
            {[
              { num: 1, label: "Select Package" },
              { num: 2, label: "Company Details" },
              { num: 3, label: "Review & Submit" },
            ].map((s, i) => (
              <div key={s.num} className="flex items-center">
                <button
                  onClick={() => {
                    if (s.num < step) setStep(s.num);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    step === s.num
                      ? "bg-navy text-white"
                      : step > s.num
                      ? "bg-cyan/10 text-cyan cursor-pointer"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      step > s.num
                        ? "bg-cyan text-white"
                        : step === s.num
                        ? "bg-white text-navy"
                        : "bg-gray-300 text-white"
                    }`}
                  >
                    {step > s.num ? (
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      s.num
                    )}
                  </span>
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
                {i < 2 && (
                  <div
                    className={`w-8 h-0.5 mx-1 ${
                      step > s.num ? "bg-cyan" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Step 1: Package Selection */}
          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold text-navy mb-6">
                Choose Your Package
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {packages.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPackage(p.id)}
                    className={`text-left rounded-xl p-6 border-2 transition-all ${
                      selectedPackage === p.id
                        ? "border-navy bg-navy/5 ring-2 ring-navy/20"
                        : "border-border bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-navy">{p.name}</h3>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedPackage === p.id
                            ? "border-navy bg-navy"
                            : "border-gray-300"
                        }`}
                      >
                        {selectedPackage === p.id && (
                          <div className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </div>
                    </div>
                    <div className="mt-2 text-2xl font-bold text-navy">
                      {p.priceFormatted}
                      <span className="text-sm text-gray-500 font-normal">
                        /year
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {p.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <svg
                            className="w-4 h-4 text-cyan shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="rounded-lg bg-navy px-8 py-3 text-sm font-semibold text-white hover:bg-navy-dark transition-colors"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Company Details */}
          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold text-navy mb-6">
                Company Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    required
                    value={formData.companyName}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Website
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://"
                    className="w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    name="contactName"
                    required
                    value={formData.contactName}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Job Title
                  </label>
                  <input
                    type="text"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State / Province
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ZIP / Postal Code
                  </label>
                  <input
                    type="text"
                    name="zip"
                    value={formData.zip}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country *
                  </label>
                  <input
                    type="text"
                    name="country"
                    required
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Additional Notes
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                    placeholder="Anything else we should know?"
                  />
                </div>
              </div>
              <div className="mt-8 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-lg border border-border px-6 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (
                      formData.companyName &&
                      formData.contactName &&
                      formData.email &&
                      formData.country
                    ) {
                      setStep(3);
                    }
                  }}
                  className="rounded-lg bg-navy px-8 py-3 text-sm font-semibold text-white hover:bg-navy-dark transition-colors"
                >
                  Review Order
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review & Submit */}
          {step === 3 && (
            <div>
              <h2 className="text-xl font-bold text-navy mb-6">
                Review Your Order
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Order Summary */}
                <div className="bg-muted rounded-xl p-6 border border-border">
                  <h3 className="font-bold text-navy mb-4">Order Summary</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Package</span>
                      <span className="font-semibold text-navy">
                        {pkg.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Term</span>
                      <span className="font-medium">Annual</span>
                    </div>
                    <hr className="border-border" />
                    <div className="flex justify-between text-base">
                      <span className="font-semibold">Total</span>
                      <span className="font-bold text-navy text-lg">
                        {pkg.priceFormatted}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">
                      What&apos;s included:
                    </h4>
                    <ul className="space-y-1.5">
                      {pkg.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <svg
                            className="w-4 h-4 text-cyan shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Company Info */}
                <div className="bg-muted rounded-xl p-6 border border-border">
                  <h3 className="font-bold text-navy mb-4">Company Info</h3>
                  <dl className="space-y-3 text-sm">
                    {[
                      ["Company", formData.companyName],
                      ["Website", formData.website],
                      ["Contact", formData.contactName],
                      ["Title", formData.jobTitle],
                      ["Email", formData.email],
                      ["Phone", formData.phone],
                      [
                        "Address",
                        [
                          formData.address,
                          formData.city,
                          formData.state,
                          formData.zip,
                          formData.country,
                        ]
                          .filter(Boolean)
                          .join(", "),
                      ],
                    ]
                      .filter(([, val]) => val)
                      .map(([label, val]) => (
                        <div key={label} className="flex gap-3">
                          <dt className="text-gray-500 w-20 shrink-0">
                            {label}
                          </dt>
                          <dd className="text-gray-800 font-medium">{val}</dd>
                        </div>
                      ))}
                    {formData.message && (
                      <div>
                        <dt className="text-gray-500 mb-1">Notes</dt>
                        <dd className="text-gray-800">{formData.message}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200 text-sm text-blue-800">
                By submitting this order you agree to be contacted by our sales
                team to finalize your listing. Payment will be processed after
                confirmation.
              </div>

              <div className="mt-8 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="rounded-lg border border-border px-6 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-cyan px-10 py-3 text-sm font-bold text-white hover:bg-cyan-light transition-colors shadow-lg shadow-cyan/25"
                >
                  Submit Order &mdash; {pkg.priceFormatted}/yr
                </button>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-gray-400">Loading...</div>
        </div>
      }
    >
      <SignupForm />
    </Suspense>
  );
}
