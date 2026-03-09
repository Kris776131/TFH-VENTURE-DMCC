import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  BarChart3,
  ArrowRight,
  TrendingUp,
  PieChart,
  FileText,
  Download,
} from "lucide-react";

export default function AIQuantReport() {
  return (
    <div className="min-h-screen bg-white">
      {/* Dark Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-48 bg-[#0a0a0a] flex items-center overflow-hidden">
        {/* Atmospheric Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] mix-blend-screen"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LCAyNTUsLCAyNTUsIDAuMDUpIi8+PC9zdmc+')] opacity-20"></div>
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
                <BarChart3 className="w-4 h-4 text-emerald-400" />
                Performance Report
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1]"
              >
                Transparent <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                  Verifiable Metrics.
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-gray-400 mb-12 leading-relaxed max-w-lg"
              >
                Real-time performance tracking and deep-dive analytics for institutional portfolios. Verifiable alpha, delivered with precision.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/ai-quant/login"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-500 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                >
                  View Dashboard <ArrowRight className="w-5 h-5" />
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
              <div className="relative z-20 w-64 h-64 rounded-full bg-[#0a0a0a] border border-emerald-500/50 flex items-center justify-center shadow-[0_0_80px_rgba(16,185,129,0.3)]">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-400/20 to-teal-500/20 animate-pulse"></div>
                <BarChart3 className="w-24 h-24 text-emerald-400 z-10" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Report Content */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-6">
                  Real-Time Strategy Performance
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  We provide transparent, verifiable performance metrics updated in real-time. Our focus is on risk-adjusted returns, targeting high Sharpe ratios with minimal drawdowns.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Target Sharpe", value: "> 2.5", icon: TrendingUp },
                    { label: "Max Drawdown", value: "< 5%", icon: PieChart },
                    { label: "Win Rate", value: "62%", icon: BarChart3 },
                    { label: "Uptime", value: "99.99%", icon: FileText },
                  ].map((stat, idx) => (
                    <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                      <stat.icon className="w-5 h-5 text-emerald-600 mb-3" />
                      <div className="text-2xl font-bold text-brand-dark mb-1">{stat.value}</div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider font-bold">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80" 
                  alt="Analytics Dashboard"
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="pt-20 border-t border-gray-100">
              <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
                <div className="max-w-2xl">
                  <h3 className="text-3xl font-bold text-brand-dark mb-4">Research & Insights</h3>
                  <p className="text-gray-500 text-lg">
                    Access our library of quantitative research papers and market insights, detailing our methodology and findings.
                  </p>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-brand-dark text-white font-bold rounded-xl hover:bg-emerald-600 transition-colors">
                  <Download className="w-4 h-4" /> Download All Reports
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  "Microstructure of DEXs",
                  "Cross-Exchange Arbitrage",
                  "Funding Rate Prediction",
                  "Volatility Surface Modeling",
                  "Sentiment Analysis NLP",
                  "On-Chain Whale Tracking"
                ].map((paper, idx) => (
                  <div key={idx} className="group p-6 bg-white rounded-2xl border border-gray-100 hover:border-emerald-500 hover:shadow-lg transition-all cursor-pointer">
                    <FileText className="w-8 h-8 text-gray-300 group-hover:text-emerald-500 mb-4 transition-colors" />
                    <h4 className="font-bold text-brand-dark group-hover:text-emerald-600 transition-colors mb-2">{paper}</h4>
                    <p className="text-xs text-gray-400">PDF • 2.4 MB • Updated Q1 2026</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
