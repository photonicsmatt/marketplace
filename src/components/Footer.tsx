import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-xl font-bold mb-4">
              <span className="text-white">PHOTONICS</span>{" "}
              <span className="text-cyan-light">marketplace</span>
              <sup className="text-cyan-light text-xs">&reg;</sup>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              The leading online directory for the photonics and optics
              industry, connecting suppliers with engineers and buyers worldwide.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gray-300">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#audience" className="text-gray-400 hover:text-white transition-colors">
                  Audience Profile
                </Link>
              </li>
              <li>
                <Link href="/#stats" className="text-gray-400 hover:text-white transition-colors">
                  Visitor Statistics
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-gray-400 hover:text-white transition-colors">
                  Exhibitor Packages
                </Link>
              </li>
              <li>
                <Link href="/signup" className="text-gray-400 hover:text-white transition-colors">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gray-300">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Photonics Media</li>
              <li>100 West St., Pittsfield, MA 01201</li>
              <li>
                <a href="mailto:marketplace@photonics.com" className="hover:text-white transition-colors">
                  marketplace@photonics.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/10 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Photonics Media. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
