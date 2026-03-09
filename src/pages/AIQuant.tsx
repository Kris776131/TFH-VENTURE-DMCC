import { useState, useEffect, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useParams, useOutletContext, useNavigate } from "react-router-dom";
import {
  Activity,
  Cpu,
  LineChart,
  ShieldAlert,
  BookOpen,
  Zap,
  ArrowRight,
  BarChart3,
  Database,
  Lock,
  RefreshCw,
  ShieldCheck,
  Globe,
  TrendingUp,
  Server
} from "lucide-react";
import { useAppContext } from "../context/AppContext";

const TABS = [
  { id: "strategy", label: "Strategy Overview", icon: Activity },
  { id: "signals", label: "Signals & Models", icon: Cpu },
  { id: "report", label: "Report", icon: BarChart3 },
];

export default function AIQuant() {
  const { tabId } = useParams();
  const initialTab = TABS.find(t => t.id === tabId)?.id || TABS[0].id;
  const [activeTab, setActiveTab] = useState(initialTab);
  const { requireAuth, openContact } = useOutletContext<{ requireAuth: () => void; openContact: () => void }>();
  const { user } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (tabId && TABS.find(t => t.id === tabId)) {
      setActiveTab(tabId);
    }
  }, [tabId]);

  const handleProtectedAction = (e: MouseEvent, path: string) => {
    if (!user) {
      e.preventDefault();
      requireAuth();
    } else {
      navigate(path);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Dark Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-48 bg-[#0a0510] flex items-center overflow-hidden">
        {/* Atmospheric Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-purple/20 rounded-full blur-[150px] mix-blend-screen"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[150px] mix-blend-screen"></div>
          
          {/* Matrix/Data Grid Background */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgNjBMMjAgNDBMMDAgMjBMMjAgMEw0MCAyMEw2MCAwTDQwIDQwTDYwIDYwTDQwIDQwTDIwIDYwIiBzdHJva2U9InJnYmEoMjU1LCAyNTUsLCAyNTUsIDAuMDIpIiBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=')] opacity-30"></div>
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
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                Algorithmic Trading Engine
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1]"
              >
                Data-Driven. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-cyan-400">
                  AI-Powered.
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-gray-400 mb-12 leading-relaxed max-w-lg"
              >
                Institutional-grade, non-custodial quantitative strategies. Keep
                your assets on your exchange while our AI-driven algorithms
                capture market alpha with limited API access.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/ai-quant/login"
                  onClick={(e) => handleProtectedAction(e, "/ai-quant/login")}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-purple to-cyan-500 text-white font-bold rounded-2xl hover:opacity-90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                >
                  Sign In / API Access <ArrowRight className="w-5 h-5" />
                </Link>
                <Link 
                  to="/ai-quant/models" 
                  onClick={(e) => handleProtectedAction(e, "/ai-quant/models")}
                  className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all backdrop-blur-sm flex items-center justify-center"
                >
                  View Models
                </Link>
              </motion.div>
            </div>

            {/* Right: Creative Visual (Neural Data Core) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden lg:flex relative h-[500px] items-center justify-center"
            >
              {/* Data Streams (SVG) */}
              <svg className="absolute inset-0 w-full h-full z-0" style={{ filter: 'drop-shadow(0 0 10px rgba(168,85,247,0.2))' }}>
                {/* Curved paths representing data flow */}
                <path d="M 50 250 Q 150 100 250 250 T 450 250" fill="none" stroke="rgba(34,211,238,0.2)" strokeWidth="2" strokeDasharray="4 8" />
                <path d="M 50 250 Q 150 400 250 250 T 450 250" fill="none" stroke="rgba(168,85,247,0.2)" strokeWidth="2" strokeDasharray="4 8" />
                <path d="M 250 50 Q 400 150 250 250 T 250 450" fill="none" stroke="rgba(34,211,238,0.2)" strokeWidth="2" strokeDasharray="4 8" />
                <path d="M 250 50 Q 100 150 250 250 T 250 450" fill="none" stroke="rgba(168,85,247,0.2)" strokeWidth="2" strokeDasharray="4 8" />
                
                {/* Concentric rings */}
                <circle cx="50%" cy="50%" r="120" fill="none" stroke="rgba(168,85,247,0.3)" strokeWidth="1" />
                <circle cx="50%" cy="50%" r="180" fill="none" stroke="rgba(34,211,238,0.1)" strokeWidth="1" strokeDasharray="2 6" />
                <circle cx="50%" cy="50%" r="240" fill="none" stroke="rgba(168,85,247,0.05)" strokeWidth="1" />
              </svg>

              {/* Central AI Core */}
              <div className="relative z-20 w-40 h-40 rounded-full bg-[#0a0510] border border-brand-purple/50 flex items-center justify-center shadow-[0_0_80px_rgba(168,85,247,0.3)]">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-purple/20 to-cyan-500/20 animate-pulse"></div>
                <Cpu className="w-16 h-16 text-cyan-400 z-10" />
                
                {/* Orbiting Nodes */}
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-transparent"
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)]"></div>
                </motion.div>
                <motion.div 
                  animate={{ rotate: -360 }} 
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-8 rounded-full border border-transparent"
                >
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-brand-purple shadow-[0_0_15px_rgba(168,85,247,0.8)]"></div>
                </motion.div>
              </div>

              {/* Floating Data Cards */}
              <motion.div 
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                className="absolute top-[15%] left-[0%] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl z-40"
              >
                <div className="flex items-center gap-3 mb-1">
                  <ShieldAlert className="w-4 h-4 text-cyan-400" />
                  <div className="text-xs text-gray-400 uppercase tracking-wider">Hybrid Strategy</div>
                </div>
                <div className="text-2xl font-bold text-white">Risk-Hedged</div>
              </motion.div>

              <motion.div 
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                className="absolute bottom-[20%] right-[0%] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl z-40"
              >
                <div className="flex items-center gap-3 mb-1">
                  <Activity className="w-4 h-4 text-brand-rose" />
                  <div className="text-xs text-gray-400 uppercase tracking-wider">Volatility Regression</div>
                </div>
                <div className="text-2xl font-bold text-white">Bidirectional</div>
              </motion.div>

              <motion.div 
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
                className="absolute top-[60%] left-[5%] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-2xl z-40 flex flex-col gap-1"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-brand-purple animate-pulse shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>
                  <div className="text-sm font-medium text-white">Continuous Updates</div>
                </div>
                <div className="text-xs text-gray-400 ml-4">SaaS Model • Zero Setup Fee</div>
              </motion.div>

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
              <h2 className="text-3xl font-bold text-brand-dark mb-8">Platform Capabilities</h2>
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-4 p-6 rounded-2xl border transition-all text-left ${
                    activeTab === tab.id
                      ? "bg-brand-dark text-white border-brand-dark shadow-xl scale-[1.02]"
                      : "bg-white text-gray-500 border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <tab.icon className={`w-6 h-6 ${activeTab === tab.id ? "text-cyan-400" : "text-gray-400"}`} />
                  <span className="font-bold">{tab.label}</span>
                </button>
              ))}
              
              <div className="mt-12 p-8 bg-brand-purple/5 rounded-3xl border border-brand-purple/10">
                <h4 className="font-bold text-brand-dark mb-2">Need a custom model?</h4>
                <p className="text-sm text-gray-500 mb-6">Our quant team can develop bespoke algorithms for institutional mandates.</p>
                <button 
                  onClick={() => {
                    if (user) {
                      openContact();
                    } else {
                      requireAuth();
                    }
                  }}
                  className="text-brand-purple font-bold flex items-center gap-2 hover:gap-3 transition-all"
                >
                  Contact Quant Desk <ArrowRight className="w-4 h-4" />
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
                  {activeTab === "strategy" && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-3xl font-bold text-brand-dark mb-6">
                          Non-Custodial API Strategy
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed">
                          Our platform operates on a strictly non-custodial basis.
                          By delegating limited trading authority via API, our
                          proprietary algorithms execute trades directly within
                          your exchange account. You maintain full ownership and
                          exclusive withdrawal rights at all times.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-2xl border border-gray-100">
                          <h4 className="font-bold text-brand-dark mb-2">
                            Asset Safety
                          </h4>
                          <p className="text-gray-500 text-sm">
                            Assets never leave your exchange account. Withdrawal
                            permissions are strictly disabled for our API keys.
                          </p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl border border-gray-100">
                          <h4 className="font-bold text-brand-dark mb-2">
                            Institutional Logic
                          </h4>
                          <p className="text-gray-500 text-sm">
                            Access high-frequency trading infrastructure and
                            risk management models used by global institutions.
                          </p>
                        </div>
                      </div>

                      <div className="pt-8 border-t border-gray-200">
                        <h3 className="text-xl font-bold text-brand-dark mb-4 leading-tight">
                          Hybrid strategy for adaptive risk hedging and efficient market positioning
                        </h3>
                        <p className="text-gray-600 text-base leading-relaxed mb-6">
                          An advanced hybrid trading strategy that combines volatility reversion with bi-directional position entries to manage hedging risk more effectively.
                        </p>
                        
                        <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
                          <div className="flex gap-4 items-start">
                            <div className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center shrink-0">
                              <Zap className="w-5 h-5 text-brand-purple" />
                            </div>
                            <div>
                              <h4 className="font-bold text-brand-dark mb-1">Subscription-Based Model</h4>
                              <p className="text-gray-500 text-sm leading-relaxed">
                                Available through a subscription-based model, it enables clients to start without a substantial upfront investment while benefiting from ongoing strategy optimization, updates, and management support aligned with changing market conditions.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "signals" && (
                    <div className="space-y-6">
                      <h2 className="text-3xl font-bold text-brand-dark mb-6">
                        Signals & Models
                      </h2>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        We process terabytes of structured and unstructured data
                        daily. Our proprietary machine learning models
                        continuously evaluate thousands of features to generate
                        predictive trading signals.
                      </p>
                      <ul className="space-y-4 mt-8">
                        {[
                          "Order Book Imbalance",
                          "On-Chain Analytics",
                          "Sentiment Analysis (NLP)",
                          "Volatility Surface Modeling",
                        ].map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-3 text-gray-700 font-medium"
                          >
                            <div className="w-2 h-2 rounded-full bg-brand-purple"></div>
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="pt-8 border-t border-gray-200">
                        <h3 className="text-2xl font-bold text-brand-dark mb-6">Available Models</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-cyan-500 transition-colors group">
                            <div className="text-3xl mb-4">🛡️</div>
                            <h4 className="text-xl font-bold text-brand-dark mb-1">Hedge Pro</h4>
                            <p className="text-xs font-medium text-cyan-500 uppercase tracking-widest mb-4">Smart-grid · AI tune</p>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6">
                              A stable, optimized hedging strategy designed for consistent risk-adjusted returns. Ideal for capital preservation with steady growth.
                            </p>
                            <div className="flex justify-between items-center text-xs font-bold">
                              <span className="text-gray-400 uppercase">Risk Profile</span>
                              <span className="text-green-600">Stable</span>
                            </div>
                          </div>

                          <div className="bg-white p-8 rounded-3xl border border-cyan-500 shadow-xl shadow-cyan-500/5 group">
                            <div className="text-3xl mb-4">🔥</div>
                            <h4 className="text-xl font-bold text-brand-dark mb-1">Circle Pro Supreme</h4>
                            <p className="text-xs font-medium text-cyan-500 uppercase tracking-widest mb-4">Smart-grid · AI tune</p>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6">
                              An aggressive rebalancing strategy using precision AI parameters. Designed to maximize alpha by leveraging market volatility.
                            </p>
                            <div className="flex justify-between items-center text-xs font-bold">
                              <span className="text-gray-400 uppercase">Risk Profile</span>
                              <span className="text-red-600">Aggressive</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "report" && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-3xl font-bold text-brand-dark mb-6">
                          Strategy Performance Report
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                          Transparent, verifiable performance metrics updated in
                          real-time for our institutional clients. We focus on
                          risk-adjusted returns, targeting a high Sharpe ratio
                          with minimal drawdowns.
                        </p>
                        
                        {/* Plausible Report Image */}
                        <div className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-2xl mb-12">
                          <img 
                            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80" 
                            alt="Performance Analytics Dashboard"
                            className="w-full h-auto"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {[
                            { label: "Target Sharpe", value: "> 2.5" },
                            { label: "Max Drawdown", value: "< 5%" },
                            { label: "Win Rate", value: "62%" },
                            { label: "Uptime", value: "99.99%" },
                          ].map((stat, idx) => (
                            <div
                              key={idx}
                              className="bg-white p-4 rounded-2xl border border-gray-100 text-center"
                            >
                              <div className="text-2xl font-bold text-brand-purple mb-1">
                                {stat.value}
                              </div>
                              <div className="text-xs text-gray-500 uppercase tracking-wider font-medium">
                                {stat.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-8 border-t border-gray-200">
                        <h3 className="text-xl font-bold text-brand-dark mb-4">
                          Rigorous Backtesting
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6">
                          Every model undergoes extensive out-of-sample testing
                          and walk-forward optimization. Our backtesting engine
                          accounts for slippage, latency, and exchange fees with
                          tick-level precision.
                        </p>
                        <div className="aspect-video bg-white rounded-2xl border border-gray-100 flex items-center justify-center overflow-hidden">
                          <img 
                            src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80" 
                            alt="Performance Report"
                            className="w-full h-full object-cover opacity-80"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>

                      <div className="pt-8 border-t border-gray-200">
                        <h3 className="text-xl font-bold text-brand-dark mb-4">
                          Research Insights
                        </h3>
                        <div className="space-y-3">
                          {[
                            "Microstructure of Decentralized Exchanges",
                            "Cross-Exchange Arbitrage Latency Optimization",
                            "Predictive Power of Funding Rates",
                          ].map((paper, idx) => (
                            <div
                              key={idx}
                              onClick={() => {
                                if (!user) {
                                  requireAuth();
                                } else {
                                  // In a real app, this would open the paper
                                  console.log(`Opening ${paper}...`);
                                }
                              }}
                              className="bg-white p-4 rounded-xl border border-gray-100 flex items-center justify-between group cursor-pointer hover:border-brand-purple transition-colors"
                            >
                              <span className="text-sm font-medium text-brand-dark group-hover:text-brand-purple transition-colors">
                                {paper}
                              </span>
                              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-brand-purple transition-colors" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-4">
              Seamless Integration
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Get your AI-powered trading engine running in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: Lock,
                title: "1. Connect API",
                desc: "Generate API keys on your exchange with 'Trade' permissions only. No withdrawal access required.",
              },
              {
                icon: Cpu,
                title: "2. Select Model",
                desc: "Choose from our suite of battle-tested quantitative models based on your risk profile.",
              },
              {
                icon: Zap,
                title: "3. Go Live",
                desc: "Our engine begins executing trades instantly. Monitor performance in real-time via your dashboard.",
              },
            ].map((step, idx) => (
              <div key={idx} className="relative group">
                <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-brand-purple/10 transition-colors duration-500">
                  <step.icon className="w-10 h-10 text-brand-purple" />
                </div>
                <h3 className="text-2xl font-bold text-brand-dark mb-4">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-24 bg-[#0a0510] text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500 rounded-full blur-[150px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Security is our <br />
                <span className="text-cyan-400 font-mono">Primary Directive.</span>
              </h2>
              <div className="space-y-8">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Non-Custodial Architecture",
                    desc: "We never hold your funds. Your assets remain in your exchange account at all times."
                  },
                  {
                    icon: Server,
                    title: "IP Whitelisting",
                    desc: "Our execution engines operate from fixed IP addresses that you whitelist on your exchange."
                  },
                  {
                    icon: Lock,
                    title: "Encrypted API Management",
                    desc: "Your API keys are encrypted using AES-256 and stored in hardware security modules (HSM)."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                      <item.icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] bg-gradient-to-br from-brand-purple/20 to-cyan-500/20 border border-white/10 flex items-center justify-center p-12">
                <div className="text-center">
                  <Lock className="w-24 h-24 text-cyan-400 mx-auto mb-8 animate-pulse" />
                  <div className="text-3xl font-bold mb-4">Bank-Grade Protection</div>
                  <p className="text-gray-400">Our infrastructure is audited regularly by leading cybersecurity firms to ensure the highest level of protection.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Edge Section */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-4">
              Our Edge
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Why institutional investors choose TFH Venture DMCC for
              quantitative strategies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Cpu,
                title: "Proprietary Infrastructure",
                desc: "Co-located servers and custom-built execution engines for minimal latency.",
              },
              {
                icon: Database,
                title: "Alternative Data",
                desc: "Access to exclusive datasets and on-chain metrics unavailable to retail participants.",
              },
              {
                icon: ShieldAlert,
                title: "Institutional Risk",
                desc: "Bank-grade risk management frameworks applied to digital asset markets.",
              },
              {
                icon: Zap,
                title: "Agile Deployment",
                desc: "Rapid iteration and deployment of new models to capture fleeting alpha.",
              },
              {
                icon: Lock,
                title: "Non-Custodial Structure",
                desc: "Assets remain in your account. We only receive limited trading authority via API.",
              },
              {
                icon: BarChart3,
                title: "Transparent Reporting",
                desc: "Real-time dashboards and comprehensive API access for client monitoring.",
              },
            ].map((edge, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-xl hover:shadow-brand-purple/5 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-6">
                  <edge.icon className="w-6 h-6 text-brand-purple" />
                </div>
                <h3 className="text-xl font-bold text-brand-dark mb-3">
                  {edge.title}
                </h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {edge.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
