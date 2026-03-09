import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useOutletContext, useParams } from "react-router-dom";
import {
  Globe,
  Users,
  Building2,
  Briefcase,
  Compass,
  ArrowRight,
  ShieldCheck,
  Zap,
  BarChart3,
  PieChart,
  Network,
  Scale,
  Gem,
  CheckCircle2,
  MapPin,
  Globe2,
  Building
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
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Left: Tab Navigation */}
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-3xl font-bold text-brand-dark mb-8">Advisory Verticals</h2>
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-4 p-6 rounded-2xl border transition-all text-left ${
                    activeTab === tab.id
                      ? "bg-[#1a2e1a] text-white border-[#1a2e1a] shadow-xl scale-[1.02]"
                      : "bg-white text-gray-500 border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <tab.icon className={`w-6 h-6 ${activeTab === tab.id ? "text-emerald-400" : "text-gray-400"}`} />
                  <span className="font-bold">{tab.label}</span>
                </button>
              ))}
              
              <div className="mt-12 p-8 bg-emerald-50 rounded-3xl border border-emerald-100">
                <h4 className="font-bold text-brand-dark mb-2">Institutional Inquiries</h4>
                <p className="text-sm text-gray-500 mb-6">Connect with our senior partners for bespoke institutional mandates and OTC requirements.</p>
                <button className="text-emerald-700 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  Contact Senior Partner <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Tab Content */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-50 rounded-[2.5rem] p-8 md:p-12 border border-gray-100 min-h-[600px]"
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
          </div>
        </div>
      </section>

      {/* Advisory Process Section */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-4">
              Our Advisory Process
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              A disciplined, multi-stage approach to digital asset management and strategic consulting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                desc: "We begin with a deep dive into your objectives, risk tolerance, and existing portfolio structure.",
              },
              {
                step: "02",
                title: "Strategy",
                desc: "Our experts design a bespoke roadmap incorporating market insights and regulatory considerations.",
              },
              {
                step: "03",
                title: "Execution",
                desc: "Seamless implementation of the strategy through our global network and institutional-grade tools.",
              },
              {
                step: "04",
                title: "Optimization",
                desc: "Continuous monitoring and periodic rebalancing to ensure alignment with evolving market conditions.",
              },
            ].map((item, idx) => (
              <div key={idx} className="relative p-8 rounded-3xl bg-gray-50 hover:bg-emerald-50 transition-colors duration-500 group">
                <div className="text-4xl font-black text-emerald-100 group-hover:text-emerald-200 transition-colors mb-6">{item.step}</div>
                <h3 className="text-xl font-bold text-brand-dark mb-4">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence Section */}
      <section className="py-24 bg-[#051005] text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent_70%)]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold mb-8">
                <Globe className="w-4 h-4" />
                Global Network
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Institutional Access <br />
                <span className="text-emerald-400 italic">Without Borders.</span>
              </h2>
              <p className="text-gray-400 text-lg mb-12 leading-relaxed">
                Operating from the heart of Dubai's DMCC, we bridge the gap between traditional finance and the digital asset frontier across EMEA and Asia.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                {[
                  { label: "Global Offices", value: "4" },
                  { label: "Partner Networks", value: "25+" },
                  { label: "AUM Advisory", value: "$500M+" },
                  { label: "Years Experience", value: "15+" }
                ].map((stat, idx) => (
                  <div key={idx}>
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-full border border-emerald-500/20 flex items-center justify-center relative">
                <div className="absolute inset-0 animate-[spin_60s_linear_infinite] opacity-30">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_15px_rgba(52,211,153,0.8)]"></div>
                </div>
                <div className="w-3/4 h-3/4 rounded-full border border-emerald-500/10 flex items-center justify-center">
                  <Compass className="w-32 h-32 text-emerald-400/20" />
                </div>
                
                {/* Location Tags */}
                <div className="absolute top-1/4 right-0 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-bold">Dubai, UAE</span>
                </div>
                <div className="absolute bottom-1/4 left-0 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-bold">Seoul, KR</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: ShieldCheck, title: "Regulatory Compliance", desc: "Operating within the DMCC framework with strict adherence to international standards." },
                  { icon: Gem, title: "Exclusive Access", desc: "Access to private rounds, institutional OTC liquidity, and bespoke investment vehicles." },
                  { icon: Network, title: "Global Ecosystem", desc: "Deep connections with exchanges, custodians, and legal experts worldwide." },
                  { icon: BarChart3, title: "Data-Driven Insights", desc: "Proprietary research and quantitative analysis informing every strategic decision." }
                ].map((item, idx) => (
                  <div key={idx} className="p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all">
                    <item.icon className="w-8 h-8 text-emerald-600 mb-4" />
                    <h4 className="font-bold text-brand-dark mb-2">{item.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-8 leading-tight">
                The Trusted Partner for <br />
                <span className="text-emerald-600">Digital Asset Strategy.</span>
              </h2>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                We provide the sophisticated guidance required to navigate the complexities of the digital asset landscape, ensuring our clients are positioned for long-term success.
              </p>
              <ul className="space-y-4 mb-12">
                {["Institutional-grade security protocols", "Comprehensive risk management frameworks", "Bespoke portfolio optimization", "24/7 dedicated advisory support"].map((text, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-brand-dark font-medium">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    {text}
                  </li>
                ))}
              </ul>
              <button 
                onClick={openContact}
                className="px-8 py-4 bg-brand-dark text-white rounded-full font-bold hover:bg-gray-800 transition-all shadow-xl hover:shadow-2xl"
              >
                Schedule a Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
