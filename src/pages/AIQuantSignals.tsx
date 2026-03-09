import { motion } from "motion/react";
import { Link, useOutletContext } from "react-router-dom";
import { MouseEvent } from "react";
import {
  Cpu,
  ArrowRight,
  Database,
  Search,
  Zap,
  LineChart,
} from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function AIQuantSignals() {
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
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-48 bg-[#050a10] flex items-center overflow-hidden">
        {/* Atmospheric Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[150px] mix-blend-screen"></div>
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[150px] mix-blend-screen"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMEg0MFY0MEgwWiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDIwSDQwTTIwIDBWMDAiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+')] opacity-30"></div>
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
                <Cpu className="w-4 h-4 text-blue-400" />
                Signals & Models
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1]"
              >
                Neural <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                  Market Intelligence.
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-gray-400 mb-12 leading-relaxed max-w-lg"
              >
                We process terabytes of data daily to generate predictive signals. Our machine learning models continuously evolve with the market.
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
                  className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-500 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(37,99,235,0.3)]"
                >
                  Access API <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden lg:flex relative h-[500px] items-center justify-center"
            >
              <div className="relative z-20 w-64 h-64 rounded-full bg-[#050a10] border border-blue-500/50 flex items-center justify-center shadow-[0_0_80px_rgba(37,99,235,0.3)]">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-400/20 to-cyan-500/20 animate-pulse"></div>
                <Cpu className="w-24 h-24 text-blue-400 z-10" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signals Content */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-16">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-brand-dark mb-6">
                Advanced Data Processing
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
                Our proprietary machine learning models continuously evaluate thousands of features to generate predictive trading signals with high confidence scores.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: Database,
                  title: "Order Book Imbalance",
                  desc: "Real-time analysis of market depth and liquidity shifts across major exchanges.",
                  color: "text-blue-500",
                  bg: "bg-blue-50"
                },
                {
                  icon: Search,
                  title: "On-Chain Analytics",
                  desc: "Tracking whale movements and protocol-level data to anticipate macro trends.",
                  color: "text-purple-500",
                  bg: "bg-purple-50"
                },
                {
                  icon: Zap,
                  title: "Sentiment Analysis",
                  desc: "NLP-driven processing of social media and news to gauge market psychology.",
                  color: "text-yellow-500",
                  bg: "bg-yellow-50"
                },
                {
                  icon: LineChart,
                  title: "Volatility Surface",
                  desc: "Complex modeling of option Greeks and implied volatility for risk-hedging.",
                  color: "text-green-500",
                  bg: "bg-green-50"
                }
              ].map((item, idx) => (
                <div key={idx} className="p-8 rounded-3xl border border-gray-100 bg-white hover:shadow-xl transition-all">
                  <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mb-6`}>
                    <item.icon className={`w-7 h-7 ${item.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-dark mb-4">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-12 border-t border-gray-100">
              <h3 className="text-3xl font-bold text-brand-dark mb-8 text-center">Available Models</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-blue-500 transition-colors group shadow-sm hover:shadow-xl">
                  <div className="text-4xl mb-6">🛡️</div>
                  <h4 className="text-2xl font-bold text-brand-dark mb-2">Hedge Pro</h4>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-6">Smart-grid · AI tune</p>
                  <p className="text-gray-500 leading-relaxed mb-8">
                    A stable, optimized hedging strategy designed for consistent risk-adjusted returns. Ideal for capital preservation with steady growth.
                  </p>
                  <div className="flex justify-between items-center pt-6 border-t border-gray-50">
                    <span className="text-gray-400 text-sm uppercase font-bold">Risk Profile</span>
                    <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-bold">Stable</span>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-blue-500 shadow-xl shadow-blue-500/5 group">
                  <div className="text-4xl mb-6">🔥</div>
                  <h4 className="text-2xl font-bold text-brand-dark mb-2">Circle Pro Supreme</h4>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-6">Smart-grid · AI tune</p>
                  <p className="text-gray-500 leading-relaxed mb-8">
                    An aggressive rebalancing strategy using precision AI parameters. Designed to maximize alpha by leveraging market volatility.
                  </p>
                  <div className="flex justify-between items-center pt-6 border-t border-gray-50">
                    <span className="text-gray-400 text-sm uppercase font-bold">Risk Profile</span>
                    <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold">Aggressive</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
