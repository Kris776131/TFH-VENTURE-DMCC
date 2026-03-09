import { motion } from "motion/react";
import { Link, useOutletContext } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  Building2,
  TrendingUp,
  Briefcase,
} from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function Home() {
  const { openContact } = useOutletContext<{ openContact: () => void }>();
  const { user } = useAppContext();

  return (
    <div className="min-h-screen">
      {/* Dark Hero Section */}
      <section className="relative h-screen bg-brand-dark flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80"
            alt="Office Team"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/50 via-brand-dark/80 to-brand-dark"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-left w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
          >
            Earn, Borrow, AI Quant <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-rose to-brand-purple">
              Digital Asset Solutions
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-2xl mb-10"
          >
            Maximize your digital asset potential with secure earn products, instant
            borrowing, and advanced AI-driven quantitative strategies.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-start"
          >
            {user ? (
              <Link
                to="/dashboard"
                className="px-20 py-5 bg-white text-brand-dark font-bold rounded-full hover:bg-gray-100 transition-colors text-xl inline-flex items-center justify-center min-w-[320px] shadow-lg"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link
                to="/auth"
                className="px-20 py-5 bg-white text-brand-dark font-bold rounded-full hover:bg-gray-100 transition-colors text-xl inline-flex items-center justify-center min-w-[320px] shadow-lg"
              >
                Sign Up
              </Link>
            )}
          </motion.div>
        </div>
      </section>

      {/* 3 Main Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-4">
              Our Core Services
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Comprehensive digital asset management tailored for the modern
              institutional investor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Earn / Borrow */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:bg-brand-rose hover:text-white transition-colors duration-300">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-white/20">
                <Building2 className="w-7 h-7 text-brand-rose group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-dark group-hover:text-white">
                Earn & Borrow
              </h3>
              <p className="text-gray-500 mb-8 group-hover:text-white/80 line-clamp-3">
                Maximize your digital asset yields with flexible earn products and
                access instant borrowing powered by Nexo's secure
                infrastructure.
              </p>
              <Link
                to="/borrow"
                className="flex items-center gap-2 font-bold text-brand-rose group-hover:text-white"
              >
                Learn more <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* AI-Quant */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:bg-brand-purple hover:text-white transition-colors duration-300">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-white/20">
                <TrendingUp className="w-7 h-7 text-brand-purple group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-dark group-hover:text-white">
                AI-Quant
              </h3>
              <p className="text-gray-500 mb-8 group-hover:text-white/80 line-clamp-3">
                Data-driven quantitative trading strategies utilizing advanced
                machine learning models to optimize risk-adjusted returns.
              </p>
              <Link
                to="/ai-quant"
                className="flex items-center gap-2 font-bold text-brand-purple group-hover:text-white"
              >
                Explore strategies <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Advisory */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:bg-brand-green hover:text-white transition-colors duration-300">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-white/20">
                <Briefcase className="w-7 h-7 text-brand-green group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-dark group-hover:text-white">
                Digital Asset Advisory
              </h3>
              <p className="text-gray-500 mb-8 group-hover:text-white/80 line-clamp-3">
                Bespoke consulting for institutional and high-net-worth
                individuals navigating the complex digital asset landscape.
              </p>
              <Link
                to="/advisory"
                className="flex items-center gap-2 font-bold text-brand-green group-hover:text-white"
              >
                View services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-6">
                Built on Trust & Security
              </h2>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                We operate under the strict regulatory framework of the Dubai
                Multi Commodities Centre (DMCC), ensuring the highest standards
                of compliance and security for our clients.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-dark mb-2">
                      DMCC Regulated
                    </h4>
                    <p className="text-gray-500">
                      Fully licensed and regulated entity operating within the
                      premier Dubai free zone.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-rose/10 flex items-center justify-center shrink-0">
                    <Building2 className="w-6 h-6 text-brand-rose" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-dark mb-2">
                      Powered by Nexo
                    </h4>
                    <p className="text-gray-500">
                      Leveraging industry-leading infrastructure for secure
                      asset custody and yield generation through Earn & Borrow.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-dark mb-2">
                      24/7 Support
                    </h4>
                    <p className="text-gray-500">
                      Dedicated account managers and technical support available
                      around the clock.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80"
                  alt="Dubai Skyline"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block">
                <div className="text-4xl font-bold text-brand-dark mb-2">
                  $2B+
                </div>
                <div className="text-gray-500 font-medium">
                  Assets under advisory and management
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-dark text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to elevate your portfolio?
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Join leading institutions and high-net-worth individuals who trust
            TFH Venture DMCC.
          </p>
          <button
            onClick={openContact}
            className="px-8 py-4 bg-white text-brand-dark font-bold rounded-full hover:bg-gray-100 transition-colors text-lg"
          >
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
}
