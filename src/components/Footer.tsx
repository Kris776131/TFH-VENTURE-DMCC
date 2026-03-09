import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="text-xl tracking-tight">
                <span className="font-light">TFH VENTURE</span>{" "}
                <span className="font-bold">DMCC</span>
              </span>
            </Link>
            <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
              Your trusted partner in the digital asset landscape, providing
              institutional-grade security and innovative investment solutions
              for a global clientele.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-500">
              Services
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link
                  to="/savings-credit"
                  className="hover:text-white transition-colors"
                >
                  Savings & Credit
                </Link>
              </li>
              <li>
                <Link
                  to="/ai-quant"
                  className="hover:text-white transition-colors"
                >
                  AI-Quant
                </Link>
              </li>
              <li>
                <Link
                  to="/advisory"
                  className="hover:text-white transition-colors"
                >
                  Digital Asset Advisory
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-500">
              Company
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link
                  to="/company"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/company"
                  className="hover:text-white transition-colors"
                >
                  Partnerships
                </Link>
              </li>
              <li>
                <Link
                  to="/company"
                  className="hover:text-white transition-colors"
                >
                  News & Insights
                </Link>
              </li>
              <li>
                <Link
                  to="/company"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} TFH Venture DMCC. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
