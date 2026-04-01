"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight">
              <span className="text-navy">PHOTONICS</span>{" "}
              <span className="text-cyan">marketplace</span>
              <sup className="text-cyan text-xs">&reg;</sup>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/#audience"
              className="text-sm font-medium text-gray-600 hover:text-navy transition-colors"
            >
              Audience
            </Link>
            <Link
              href="/#stats"
              className="text-sm font-medium text-gray-600 hover:text-navy transition-colors"
            >
              Stats
            </Link>
            <Link
              href="/pricing"
              className="text-sm font-medium text-gray-600 hover:text-navy transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-dark transition-colors"
            >
              Get Started
            </Link>
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/#audience"
              className="block px-3 py-2 text-sm font-medium text-gray-600 hover:text-navy"
              onClick={() => setMobileOpen(false)}
            >
              Audience
            </Link>
            <Link
              href="/#stats"
              className="block px-3 py-2 text-sm font-medium text-gray-600 hover:text-navy"
              onClick={() => setMobileOpen(false)}
            >
              Stats
            </Link>
            <Link
              href="/pricing"
              className="block px-3 py-2 text-sm font-medium text-gray-600 hover:text-navy"
              onClick={() => setMobileOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/signup"
              className="block px-3 py-2 text-sm font-semibold text-white bg-navy rounded-lg text-center"
              onClick={() => setMobileOpen(false)}
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
