import { MouseEvent } from "react";
import { motion } from "motion/react";
import { Link, useOutletContext, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  Building2,
  TrendingUp,
  Briefcase,
  Plus,
} from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function Home() {
  const { openContact, requireAuth } = useOutletContext<{ openContact: () => void; requireAuth: () => void }>();
  const { user } = useAppContext();
  const navigate = useNavigate();

  const handleProtectedAction = (e: MouseEvent, path: string) => {
    if (!user) {
      e.preventDefault();
      requireAuth();
    } else {
      navigate(path);
    }
  };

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

        {/* Partnership Signature Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute bottom-10 right-10 z-20 flex flex-col items-end"
        >
          <div className="mb-3">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Nexo_logo.svg/1200px-Nexo_logo.svg.png" 
              alt="Nexo" 
              className="h-6 md:h-8 brightness-0 invert opacity-90" 
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-white/40 text-[9px] md:text-[10px] font-medium uppercase tracking-[0.3em] mr-1">
            Official Digital Asset Partner
          </p>
        </motion.div>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Earn */}
            <Link 
              to="/earn-borrow" 
              onClick={(e) => handleProtectedAction(e, "/earn-borrow")}
              className="group block"
            >
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl mb-6">
                <img
                  src="https://images.unsplash.com/photo-1621933486600-10f2d44f6a4e?auto=format&fit=crop&q=80"
                  alt="Earn"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent"></div>
                <div className="absolute top-8 left-8 right-8 flex justify-between items-start">
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    Earn
                  </h3>
                  <div className="w-10 h-10 rounded-xl border border-white/30 flex items-center justify-center text-white backdrop-blur-md group-hover:bg-white group-hover:text-brand-dark transition-all duration-300">
                    <Plus className="w-5 h-5" />
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Open an account and earn up to <span className="font-bold text-brand-dark">15% annually</span> on your digital assets.
              </p>
            </Link>

            {/* Borrow */}
            <Link 
              to="/borrow" 
              onClick={(e) => handleProtectedAction(e, "/borrow")}
              className="group block"
            >
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl mb-6">
                <img
                  src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80"
                  alt="Borrow"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent"></div>
                <div className="absolute top-8 left-8 right-8 flex justify-between items-start">
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    Borrow
                  </h3>
                  <div className="w-10 h-10 rounded-xl border border-white/30 flex items-center justify-center text-white backdrop-blur-md group-hover:bg-white group-hover:text-brand-dark transition-all duration-300">
                    <Plus className="w-5 h-5" />
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Access <span className="font-bold text-brand-dark">instant credit lines</span> and manage your assets without selling your crypto.
              </p>
            </Link>

            {/* AI-Quant */}
            <Link 
              to="/ai-quant" 
              onClick={(e) => handleProtectedAction(e, "/ai-quant")}
              className="group block"
            >
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl mb-6">
                <img
                  src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80"
                  alt="AI-Quant"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent"></div>
                <div className="absolute top-8 left-8 right-8 flex justify-between items-start">
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    AI-Quant
                  </h3>
                  <div className="w-10 h-10 rounded-xl border border-white/30 flex items-center justify-center text-white backdrop-blur-md group-hover:bg-white group-hover:text-brand-dark transition-all duration-300">
                    <Plus className="w-5 h-5" />
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Utilize advanced <span className="font-bold text-brand-dark">AI-driven strategies</span> to optimize your portfolio's performance.
              </p>
            </Link>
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
            onClick={() => {
              if (user) {
                openContact();
              } else {
                requireAuth();
              }
            }}
            className="px-8 py-4 bg-white text-brand-dark font-bold rounded-full hover:bg-gray-100 transition-colors text-lg"
          >
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
}
