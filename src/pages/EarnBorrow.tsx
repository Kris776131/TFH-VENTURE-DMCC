import { motion } from "motion/react";
import { ArrowRight, Wallet, LineChart, Lock, RefreshCw } from "lucide-react";
import { Link, useOutletContext } from "react-router-dom";
import { MouseEvent } from "react";
import EarnSimulator from "../components/EarnSimulator";
import RatesTable from "../components/RatesTable";
import { useAppContext } from "../context/AppContext";

export default function EarnBorrow() {
  const { requireAuth } = useOutletContext<{ requireAuth: () => void }>();
  const { user } = useAppContext();

  const handleProtectedAction = (e: MouseEvent, path: string) => {
    if (!user) {
      e.preventDefault();
      requireAuth();
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Dark Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-48 bg-brand-dark flex items-center overflow-hidden">
        {/* Atmospheric Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-rose/20 rounded-full blur-[120px] mix-blend-screen"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-purple/20 rounded-full blur-[120px] mix-blend-screen"></div>
          
          {/* Subtle Grid */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LCAyNTUsLCAyNTUsIDAuMDUpIi8+PC9zdmc+')] opacity-50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text Content */}
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-white text-sm font-medium mb-8 border border-white/10 backdrop-blur-sm"
              >
                <span className="w-2 h-2 rounded-full bg-brand-rose animate-pulse"></span>
                Institutional Yields
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1]"
              >
                Compound Wealth. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-rose to-brand-purple">
                  Autopilot Growth.
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-gray-400 mb-12 leading-relaxed max-w-lg"
              >
                Earn up to 8% APY on Bitcoin, Ethereum, and Tether. Daily compounding, zero lock-ups, and institutional-grade security.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <button 
                  onClick={() => {
                    if (user) {
                      document.getElementById('rates-table')?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      requireAuth();
                    }
                  }}
                  className="px-8 py-4 bg-gradient-to-r from-brand-rose to-brand-purple text-white font-bold rounded-2xl hover:opacity-90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(225,29,72,0.3)]"
                >
                  Start Earning
                </button>
                <a href="#rates-table" className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all backdrop-blur-sm flex items-center justify-center">
                  View Rates
                </a>
              </motion.div>
            </div>

            {/* Right: Creative Visual (Orbital Ecosystem) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden lg:flex relative h-[500px] items-center justify-center"
            >
              {/* Connecting Lines (SVG) */}
              <svg className="absolute inset-0 w-full h-full z-0" style={{ filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.1))' }}>
                <circle cx="50%" cy="50%" r="140" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="50%" cy="50%" r="220" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />
              </svg>

              {/* Central Core */}
              <div className="relative z-20 w-56 h-56 rounded-full bg-brand-dark/80 backdrop-blur-xl border border-white/10 flex flex-col items-center justify-center shadow-[0_0_60px_rgba(225,29,72,0.15)]">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-rose/20 to-brand-purple/20 animate-pulse"></div>
                <span className="text-gray-400 text-sm font-medium uppercase tracking-widest mb-1 z-10">Max Yield</span>
                <span className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-rose to-brand-purple z-10">8%</span>
                <span className="text-white/60 text-sm mt-1 z-10">APY</span>
              </div>

              {/* Orbiting Coins */}
              {/* BTC */}
              <motion.div 
                animate={{ y: [-15, 15, -15], rotate: [0, 5, -5, 0] }} 
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} 
                className="absolute top-[10%] right-[15%] w-24 h-24 rounded-full bg-[#F7931A]/10 backdrop-blur-xl border border-[#F7931A]/30 flex items-center justify-center shadow-[0_0_40px_rgba(247,147,26,0.2)] z-30"
              >
                <span className="text-[#F7931A] text-4xl font-bold">₿</span>
              </motion.div>

              {/* ETH */}
              <motion.div 
                animate={{ y: [15, -15, 15], rotate: [0, -5, 5, 0] }} 
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }} 
                className="absolute bottom-[15%] right-[25%] w-20 h-20 rounded-full bg-[#627EEA]/10 backdrop-blur-xl border border-[#627EEA]/30 flex items-center justify-center shadow-[0_0_40px_rgba(98,126,234,0.2)] z-30"
              >
                <span className="text-[#627EEA] text-3xl font-bold">Ξ</span>
              </motion.div>

              {/* USDT */}
              <motion.div 
                animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }} 
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }} 
                className="absolute top-[40%] left-[5%] w-20 h-20 rounded-full bg-[#26A17B]/10 backdrop-blur-xl border border-[#26A17B]/30 flex items-center justify-center shadow-[0_0_40px_rgba(38,161,123,0.2)] z-30"
              >
                <span className="text-[#26A17B] text-3xl font-bold">₮</span>
              </motion.div>

              {/* Floating Info Cards */}
              <motion.div 
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-[5%] left-[10%] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl z-40"
              >
                <div className="text-xs text-gray-400 mb-1 uppercase tracking-wider">Interest Earned</div>
                <div className="text-2xl font-bold text-white">$30,800.50</div>
              </motion.div>

              <motion.div 
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute bottom-[5%] left-[15%] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl z-40 flex items-center gap-3"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.8)]"></div>
                <div className="text-sm font-medium text-white">Daily Payouts Active</div>
              </motion.div>

            </motion.div>
          </div>
        </div>
      </section>

      {/* Rates Table Section (Nexo-style "Earn on your terms") */}
      <RatesTable />

      {/* Earn Simulator Section (Nexo-style "Calculate your passive income") */}
      <EarnSimulator />

      {/* Products Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Earn */}
            <div className="space-y-8">
              <div className="w-16 h-16 bg-brand-rose/10 rounded-2xl flex items-center justify-center">
                <LineChart className="w-8 h-8 text-brand-rose" />
              </div>
              <h2 className="text-4xl font-bold text-brand-dark">
                Earn Products
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                Earn compounding interest on your digital assets with daily
                payouts and zero hidden fees.
              </p>

              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-xl font-bold text-brand-dark mb-2">
                    Flexible Earn
                  </h3>
                  <p className="text-gray-500">
                    Add or withdraw funds at any time while earning top-tier
                    yields paid out daily.
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-xl font-bold text-brand-dark mb-2">
                    Fixed-Term Earn
                  </h3>
                  <p className="text-gray-500">
                    Lock your assets for 1 to 36 months to earn premium interest
                    rates.
                  </p>
                </div>
              </div>
            </div>

            {/* Borrow */}
            <div className="space-y-8">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center">
                <Wallet className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-4xl font-bold text-brand-dark">
                Borrow Products
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                Access instant liquidity against your digital assets without
                selling them. Powered by Nexo infrastructure.
              </p>

              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-xl font-bold text-brand-dark mb-2">
                    Instant Borrowing
                  </h3>
                  <p className="text-gray-500 mb-4">
                    Borrow cash or stablecoins instantly using your crypto as
                    collateral. Rates starting from 0% APR.
                  </p>
                  <Link to="/borrow" className="text-blue-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="text-xl font-bold text-brand-dark mb-2">
                    Flexible Repayment
                  </h3>
                  <p className="text-gray-500">
                    Pay off your balance partially or fully at any time with no
                    minimum monthly payments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-4">
              How It Works
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              A seamless process to start earning or borrowing in minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: Lock,
                title: "1. Create Account",
                desc: "Sign up and complete our secure institutional onboarding process.",
              },
              {
                icon: Wallet,
                title: "2. Deposit Assets",
                desc: "Transfer your digital assets to your secure, insured wallet.",
              },
              {
                icon: LineChart,
                title: "3. Choose Product",
                desc: "Select between flexible earn, fixed terms, or instant borrowing.",
              },
              {
                icon: RefreshCw,
                title: "4. Earn or Borrow",
                desc: "Start earning daily interest or receive your credit line instantly.",
              },
            ].map((step, idx) => (
              <div key={idx} className="relative">
                {idx < 3 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200"></div>
                )}
                <div className="relative z-10 bg-white w-16 h-16 rounded-full border-4 border-gray-50 flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <step.icon className="w-6 h-6 text-brand-rose" />
                </div>
                <h3 className="text-xl font-bold text-brand-dark text-center mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-center text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Powered by Nexo CTA */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <img
            src="https://nexo.com/media/nexo-logo-dark.svg"
            alt="Nexo"
            className="h-12 mx-auto mb-8 opacity-50 grayscale"
          />
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-6">
            Powered by Nexo Infrastructure
          </h2>
          <p className="text-gray-500 mb-10 text-lg">
            Our earn and borrow products utilize Nexo's battle-tested,
            regulated, and insured infrastructure to guarantee the safety of
            your assets.
          </p>
          <a
            href="https://nexo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-dark text-white font-bold rounded-full hover:bg-brand-rose transition-colors"
          >
            Visit Nexo.com <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </div>
  );
}
