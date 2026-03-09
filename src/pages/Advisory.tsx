import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useOutletContext, useParams } from "react-router-dom";
import {
  Building,
  Users,
  Briefcase,
  Globe2,
  PieChart,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const TABS = [
  { id: "institutional", label: "Institutional", icon: Building },
  { id: "individual", label: "Individual", icon: Users },
  { id: "otc", label: "OTC Desk", icon: Briefcase },
  { id: "international", label: "International Investing", icon: Globe2 },
  { id: "portfolio", label: "Portfolio Advisory", icon: PieChart },
];

export default function Advisory() {
  const { tabId } = useParams();
  const initialTab = TABS.find(t => t.id === tabId)?.id || TABS[0].id;
  
  const [activeTab, setActiveTab] = useState(initialTab);
  const { openContact } = useOutletContext<{ openContact: () => void }>();

  useEffect(() => {
    if (tabId && TABS.find(t => t.id === tabId)) {
      setActiveTab(tabId);
    }
  }, [tabId]);

  return (
    <div className="min-h-screen bg-white">
      {/* Dark Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-48 bg-[#05100a] flex items-center overflow-hidden">
        {/* Atmospheric Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-900/20 rounded-full blur-[150px] mix-blend-screen"></div>
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-[150px] mix-blend-screen"></div>
          
          {/* Topographic / Contour Map Background */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c1.38 0 2.63.56 3.54 1.46L12 22l-2-2 1.54-1.54C10.63 17.56 9.38 17 8 17c-2.76 0-5 2.24-5 5s2.24 5 5 5c1.38 0 2.63-.56 3.54-1.46L14 28l2 2-1.54 1.54C13.37 32.44 12.12 33 10.75 33c-2.76 0-5-2.24-5-5s2.24-5 5-5c1.38 0 2.63.56 3.54 1.46L12 22l-2-2 1.54-1.54C10.63 17.56 9.38 17 8 17zm0 14c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0-10c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z' fill='%23D4AF37' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")` }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text Content */}
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-[#D4AF37] text-sm font-medium mb-8 border border-[#D4AF37]/30 backdrop-blur-sm"
              >
                <Briefcase className="w-4 h-4" />
                Bespoke Consulting
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1]"
              >
                Navigate the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]">
                  Digital Frontier.
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-emerald-100/70 mb-12 leading-relaxed max-w-lg"
              >
                Strategic advisory services for institutions and high-net-worth
                individuals seeking exposure to digital assets.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <button
                  onClick={openContact}
                  className="px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#B5952F] text-[#05100a] font-bold rounded-2xl hover:opacity-90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(212,175,55,0.3)] flex items-center gap-2"
                >
                  Contact Advisory Team <ArrowRight className="w-5 h-5" />
                </button>
              </motion.div>
            </div>

            {/* Right: Creative Visual (Global Network / Compass) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden lg:flex relative h-[500px] items-center justify-center"
            >
              {/* Outer Golden Rings */}
              <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-[#D4AF37]/20 border-dashed"
              ></motion.div>
              <motion.div 
                animate={{ rotate: -360 }} 
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 rounded-full border border-emerald-500/20"
              ></motion.div>

              {/* Central Core (The Compass) */}
              <div className="relative z-20 w-48 h-48 rounded-full bg-[#05100a]/80 backdrop-blur-xl border border-[#D4AF37]/40 flex flex-col items-center justify-center shadow-[0_0_60px_rgba(212,175,55,0.15)]">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#D4AF37]/10 to-emerald-500/10 animate-pulse"></div>
                <Globe2 className="w-16 h-16 text-[#D4AF37] z-10 mb-2 opacity-80" />
                <span className="text-white font-bold tracking-widest uppercase text-sm z-10">Global</span>
                <span className="text-[#D4AF37] text-xs tracking-widest uppercase z-10">Network</span>
              </div>

              {/* Orbiting Nodes (Advisory Pillars) */}
              <motion.div 
                animate={{ y: [-10, 10, -10], x: [-5, 5, -5] }} 
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} 
                className="absolute top-[15%] right-[10%] bg-[#05100a]/60 backdrop-blur-xl border border-[#D4AF37]/30 rounded-2xl p-4 shadow-[0_0_30px_rgba(212,175,55,0.1)] z-30 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                  <Building className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">Institutional</div>
                  <div className="text-emerald-100/50 text-xs">Strategy</div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [10, -10, 10], x: [5, -5, 5] }} 
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }} 
                className="absolute bottom-[20%] right-[15%] bg-[#05100a]/60 backdrop-blur-xl border border-emerald-500/30 rounded-2xl p-4 shadow-[0_0_30px_rgba(16,185,129,0.1)] z-30 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <PieChart className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">Portfolio</div>
                  <div className="text-emerald-100/50 text-xs">Management</div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [-8, 8, -8], x: [8, -8, 8] }} 
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2 }} 
                className="absolute top-[45%] left-[0%] bg-[#05100a]/60 backdrop-blur-xl border border-[#D4AF37]/30 rounded-2xl p-4 shadow-[0_0_30px_rgba(212,175,55,0.1)] z-30 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">HNWI</div>
                  <div className="text-emerald-100/50 text-xs">Bespoke</div>
                </div>
              </motion.div>

              {/* Connecting Lines */}
              <svg className="absolute inset-0 w-full h-full z-10 opacity-30">
                <line x1="50%" y1="50%" x2="85%" y2="25%" stroke="#D4AF37" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="50%" y1="50%" x2="80%" y2="75%" stroke="#10B981" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="50%" y1="50%" x2="15%" y2="50%" stroke="#D4AF37" strokeWidth="1" strokeDasharray="4 4" />
              </svg>

            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100 min-h-[500px]"
            >
                  {activeTab === "institutional" && (
                    <div className="space-y-6">
                      <h2 className="text-3xl font-bold text-brand-dark mb-6">
                        Institutional Advisory
                      </h2>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        We assist family offices, hedge funds, and corporate
                        treasuries in developing and executing comprehensive
                        digital asset strategies. Our team provides end-to-end
                        support from infrastructure setup to ongoing portfolio
                        management.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        {[
                          "Corporate Treasury Management",
                          "Custody Solutions Setup",
                          "Regulatory Compliance Guidance",
                          "Risk Management Frameworks",
                        ].map((feature, idx) => (
                          <div
                            key={idx}
                            className="bg-white p-6 rounded-2xl border border-gray-100 flex items-start gap-3"
                          >
                            <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0" />
                            <span className="font-bold text-brand-dark">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "individual" && (
                    <div className="space-y-6">
                      <h2 className="text-3xl font-bold text-brand-dark mb-6">
                        Individual Advisory
                      </h2>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        Tailored wealth management solutions for high-net-worth
                        individuals. We demystify the digital asset ecosystem
                        and create personalized strategies aligned with your
                        risk tolerance and financial goals.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        {[
                          "Personalized Investment Strategy",
                          "Secure Wallet Setup & Education",
                          "Tax Optimization Strategies",
                          "Estate Planning for Crypto",
                        ].map((feature, idx) => (
                          <div
                            key={idx}
                            className="bg-white p-6 rounded-2xl border border-gray-100 flex items-start gap-3"
                          >
                            <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0" />
                            <span className="font-bold text-brand-dark">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "otc" && (
                    <div className="space-y-6">
                      <h2 className="text-3xl font-bold text-brand-dark mb-6">
                        OTC Desk
                      </h2>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        Execute large-volume trades with zero price slippage.
                        Our Over-The-Counter desk provides deep liquidity and
                        discreet execution for block trades across major digital
                        assets.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        {[
                          "Zero Price Slippage",
                          "Deep Liquidity Pools",
                          "Same-Day Settlement",
                          "Dedicated Account Manager",
                        ].map((feature, idx) => (
                          <div
                            key={idx}
                            className="bg-white p-6 rounded-2xl border border-gray-100 flex items-start gap-3"
                          >
                            <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0" />
                            <span className="font-bold text-brand-dark">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "international" && (
                    <div className="space-y-6">
                      <h2 className="text-3xl font-bold text-brand-dark mb-6">
                        International Investing
                      </h2>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        Leverage our global network and DMCC regulatory
                        framework to access international digital asset
                        opportunities. We help clients navigate cross-border
                        investments securely.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        {[
                          "Cross-Border Capital Flows",
                          "Jurisdictional Arbitrage",
                          "Global Market Access",
                          "Multi-Currency Support",
                        ].map((feature, idx) => (
                          <div
                            key={idx}
                            className="bg-white p-6 rounded-2xl border border-gray-100 flex items-start gap-3"
                          >
                            <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0" />
                            <span className="font-bold text-brand-dark">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "portfolio" && (
                    <div className="space-y-6">
                      <h2 className="text-3xl font-bold text-brand-dark mb-6">
                        Portfolio Advisory
                      </h2>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        Active and passive portfolio construction utilizing
                        modern portfolio theory adapted for digital assets. We
                        provide ongoing rebalancing and performance attribution.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        {[
                          "Asset Allocation Modeling",
                          "Yield Generation Strategies",
                          "Risk-Adjusted Rebalancing",
                          "Comprehensive Reporting",
                        ].map((feature, idx) => (
                          <div
                            key={idx}
                            className="bg-white p-6 rounded-2xl border border-gray-100 flex items-start gap-3"
                          >
                            <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0" />
                            <span className="font-bold text-brand-dark">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
