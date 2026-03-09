import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Menu, X, Globe, Moon, Sun, User } from "lucide-react";
import clsx from "clsx";
import { useAppContext } from "../context/AppContext";

interface HeaderProps {
  onOpenContact: () => void;
}

const MENU_ITEMS = [
  {
    id: "earn-borrow",
    label: "Earn/Borrow",
    path: "/earn-borrow",
    cta: { text: "Go to Nexo →", link: "https://nexo.com", external: true },
    links: [
      { label: "Earn", path: "/earn-borrow#earn-simulator" },
      { label: "Borrow", path: "/borrow" },
      { label: "Nexo", path: "/nexo" },
    ],
  },
  {
    id: "ai-quant",
    label: "AI-Quant",
    path: "/ai-quant",
    cta: {
      text: "Sign In / API Access →",
      link: "/auth",
      external: false,
    },
    links: [
      { label: "Strategy Overview", path: "/ai-quant/strategy" },
      { label: "Signals & Models", path: "/ai-quant/signals" },
      { label: "Report", path: "/ai-quant/report" },
    ],
  },
  {
    id: "advisory",
    label: "Digital Asset Advisory",
    path: "/advisory",
    cta: { text: "Contact Advisory Team →", action: "contact" },
    links: [
      { label: "Institutional", path: "/advisory/institutional" },
      { label: "Individual", path: "/advisory/individual" },
      { label: "OTC Desk", path: "/advisory/otc" },
      { label: "International Investing", path: "/advisory/international" },
      { label: "Portfolio Advisory", path: "/advisory/portfolio" },
    ],
  },
  {
    id: "company",
    label: "Company",
    path: "/company",
    cta: { text: "View all →", link: "/company", external: false },
    links: [
      { label: "About Us", path: "/company/about" },
      { label: "Partnerships", path: "/company/partners" },
      { label: "News / Insights", path: "/company/news" },
      { label: "Contact", path: "/company/contact" },
    ],
  },
];

export default function Header({ onOpenContact }: HeaderProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user } = useAppContext();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setIsScrolled(scrolled > 10);
      setIsPastHero(scrolled > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCtaClick = (cta: any) => {
    if (cta.action === "contact") {
      onOpenContact();
      setActiveMenu(null);
    }
  };

  const isHomePage = location.pathname === "/";
  const darkHeroPages = ["/", "/earn-borrow", "/borrow", "/ai-quant", "/ai-quant/strategy", "/ai-quant/signals", "/ai-quant/report", "/advisory", "/nexo", "/company"];
  const hasDarkHero = darkHeroPages.includes(location.pathname);

  const isGlassy = (hasDarkHero ? isPastHero : isScrolled) || activeMenu || isMobileMenuOpen;
  const isDarkTheme = hasDarkHero && !isGlassy;

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-500",
        isDarkTheme ? "text-white" : "text-brand-dark",
        !isGlassy && "bg-transparent",
        isGlassy && "bg-white/80 backdrop-blur-lg shadow-sm border-b border-gray-100",
        (activeMenu || isMobileMenuOpen) && "bg-white shadow-md",
      )}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between relative">
        {/* Left: Logo */}
        <Link
          to="/"
          className="relative z-50 shrink-0"
          onClick={() => setActiveMenu(null)}
        >
          <span className="text-xl tracking-tight">
            <span className="font-light">TFH VENTURE</span>{" "}
            <span className="font-bold">DMCC</span>
          </span>
        </Link>

        {/* Center: Desktop Nav */}
        <nav className="hidden lg:flex h-full items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {MENU_ITEMS.map((item) => (
            <div
              key={item.id}
              className="h-full flex items-center cursor-default"
              onMouseEnter={() => setActiveMenu(item.id)}
            >
              <span className="text-sm font-medium hover:opacity-70 transition-opacity">
                {item.label}
              </span>
            </div>
          ))}
        </nav>

        {/* Right: Actions (Desktop) */}
        <div className="hidden lg:flex items-center gap-6 relative z-50 shrink-0">
          <button className="flex items-center gap-1.5 text-sm font-medium hover:opacity-70 transition-opacity">
            <Globe className="w-4 h-4" />
            <span>EN</span>
          </button>

          {user ? (
            <>
              <Link
                to="/dashboard"
                className="text-sm font-medium hover:opacity-70 transition-opacity"
              >
                Dashboard
              </Link>
              <Link
                to="/profile"
                className={clsx(
                  "flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all hover:scale-105 active:scale-95 shadow-sm hover:shadow-md",
                  "bg-brand-dark text-white hover:bg-gray-800",
                )}
              >
                <User className="w-4 h-4" />
                My Page
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/auth"
                className="text-sm font-medium hover:opacity-70 transition-opacity"
              >
                Log In
              </Link>
              <Link
                to="/auth"
                className={clsx(
                  "px-8 py-3.5 rounded-full text-base font-bold transition-all hover:scale-105 active:scale-95 shadow-sm hover:shadow-md",
                  "bg-brand-dark text-white hover:bg-gray-800",
                )}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden relative z-50 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mega Menu Dropdown */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-xl overflow-hidden hidden md:block"
          >
            <div className="max-w-7xl mx-auto flex min-h-[320px]">
              {MENU_ITEMS.map(
                (item) =>
                  item.id === activeMenu && (
                    <div key={item.id} className="w-full flex">
                      {/* Left CTA Section */}
                      <div className="w-1/3 bg-gray-50/50 p-12 flex flex-col justify-between border-r border-gray-100">
                        <div>
                          <h3 className="text-2xl font-bold text-brand-dark mb-4">
                            {item.label}
                          </h3>
                          <p className="text-gray-500 text-sm leading-relaxed">
                            Explore our comprehensive suite of services tailored
                            for institutional and individual clients.
                          </p>
                        </div>

                        {item.cta.action === "contact" ? (
                          <button
                            onClick={() => handleCtaClick(item.cta)}
                            className="flex items-center gap-2 text-brand-dark font-bold hover:text-brand-rose transition-colors group mt-8"
                          >
                            {item.cta.text}
                          </button>
                        ) : item.cta.external ? (
                          <a
                            href={item.cta.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-brand-dark font-bold hover:text-brand-rose transition-colors group mt-8"
                          >
                            {item.cta.text}
                          </a>
                        ) : (
                          <Link
                            to={item.cta.link!}
                            onClick={() => setActiveMenu(null)}
                            className="flex items-center gap-2 text-brand-dark font-bold hover:text-brand-rose transition-colors group mt-8"
                          >
                            {item.cta.text}
                          </Link>
                        )}
                      </div>

                      {/* Right Links Section */}
                      <div className="w-2/3 p-12">
                        <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                          {item.links.map((link, idx) => (
                            <Link
                              key={idx}
                              to={link.path}
                              onClick={() => setActiveMenu(null)}
                              className="group flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors"
                            >
                              <span className="font-medium text-brand-dark group-hover:text-brand-rose transition-colors">
                                {link.label}
                              </span>
                              <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-brand-rose transition-colors" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ),
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-20 left-0 right-0 bg-white overflow-y-auto"
          >
            <div className="p-6 space-y-8">
              {MENU_ITEMS.map((item) => (
                <div key={item.id} className="space-y-4">
                  <div
                    className="block text-lg font-bold text-brand-dark border-b border-gray-100 pb-2"
                  >
                    {item.label}
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {item.links.map((link, idx) => (
                      <Link
                        key={idx}
                        to={link.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-gray-600 py-2 hover:text-brand-rose"
                      >
                        {link.label}
                      </Link>
                    ))}

                    {item.cta.action === "contact" ? (
                      <button
                        onClick={() => {
                          onOpenContact();
                          setIsMobileMenuOpen(false);
                        }}
                        className="text-brand-dark font-bold py-2 text-left mt-2"
                      >
                        {item.cta.text}
                      </button>
                    ) : item.cta.external ? (
                      <a
                        href={item.cta.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-dark font-bold py-2 mt-2"
                      >
                        {item.cta.text}
                      </a>
                    ) : (
                      <Link
                        to={item.cta.link!}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-brand-dark font-bold py-2 mt-2"
                      >
                        {item.cta.text}
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
