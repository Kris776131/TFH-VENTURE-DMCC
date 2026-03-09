import { motion } from "motion/react";
import { Link, useOutletContext } from "react-router-dom";
import { MouseEvent } from "react";
import {
  Activity,
  ArrowRight,
  ShieldCheck,
  Zap,
  Cpu,
} from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function AIQuantStrategy() {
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
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-48 bg-[#0a0510] flex items-center overflow-hidden">
        {/* Atmospheric Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-purple/20 rounded-full blur-[150px] mix-blend-screen"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[150px] mix-blend-screen"></div>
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
                <Activity className="w-4 h-4 text-cyan-400" />
                Strategy Overview
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1]"
              >
                Institutional <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-cyan-400">
                  Quantitative Alpha.
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-gray-400 mb-12 leading-relaxed max-w-lg"
              >
                Sophisticated, non-custodial algorithmic strategies designed for the digital asset landscape. Maintain absolute control of your capital while leveraging institutional-grade execution.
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
                  Get Started <ArrowRight className="w-5 h-5" />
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
              <div className="relative z-20 w-64 h-64 rounded-full bg-[#0a0510] border border-brand-purple/50 flex items-center justify-center shadow-[0_0_80px_rgba(168,85,247,0.3)]">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-purple/20 to-cyan-500/20 animate-pulse"></div>
                <Activity className="w-24 h-24 text-cyan-400 z-10" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Strategy Content */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-20">
            {/* Main Strategy Section */}
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-8">
                Non-Custodial Infrastructure
              </h2>
              <p className="text-gray-600 text-xl leading-relaxed max-w-3xl mx-auto mb-12">
                Our architecture is engineered on a strictly non-custodial framework. 
                By utilizing secure API integration with limited trading permissions, 
                our proprietary algorithms execute strategies directly within your 
                existing exchange environment. This ensures that clients maintain 
                absolute asset ownership and exclusive withdrawal authority at all times.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                <div className="bg-gray-50 p-10 rounded-[40px] border border-gray-100 hover:shadow-xl transition-all duration-500">
                  <div className="w-16 h-16 rounded-2xl bg-brand-purple/10 flex items-center justify-center mb-8">
                    <Cpu className="w-8 h-8 text-brand-purple" />
                  </div>
                  <h4 className="text-2xl font-bold text-brand-dark mb-4">
                    Algorithmic Infrastructure
                  </h4>
                  <p className="text-gray-500 text-lg leading-relaxed">
                    Leveraging high-frequency execution engines and sophisticated 
                    risk-management frameworks, our infrastructure provides 
                    institutional-grade access to digital asset markets with 
                    low-latency connectivity.
                  </p>
                </div>
                <div className="bg-gray-50 p-10 rounded-[40px] border border-gray-100 hover:shadow-xl transition-all duration-500">
                  <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center mb-8">
                    <Activity className="w-8 h-8 text-cyan-500" />
                  </div>
                  <h4 className="text-2xl font-bold text-brand-dark mb-4">
                    Hybrid Hedging Framework
                  </h4>
                  <p className="text-gray-500 text-lg leading-relaxed">
                    Our core methodology utilizes a hybrid approach designed for 
                    adaptive risk mitigation. By integrating volatility-based signals 
                    with sophisticated hedging protocols, the strategy seeks to 
                    maintain a market-neutral posture.
                  </p>
                </div>
              </div>
            </div>

            {/* Hybrid Strategy Deep Dive */}
            <div className="pt-20 border-t border-gray-100">
              <div className="max-w-3xl mx-auto text-center mb-16">
                <h3 className="text-3xl md:text-4xl font-bold text-brand-dark mb-8 leading-tight">
                  Strategic Advantages & Performance Drivers
                </h3>
                <p className="text-gray-600 text-xl leading-relaxed">
                  The strategy leverages volatility reversion to optimize entry points, 
                  utilizes bi-directional positioning for enhanced capital efficiency, 
                  and undergoes continuous algorithmic optimization to adapt to 
                  evolving market microstructure.
                </p>
              </div>
              
              <div className="relative p-12 rounded-[48px] bg-white border border-gray-100 shadow-2xl shadow-brand-purple/10 overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-brand-purple/10 to-cyan-500/10 blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center">
                  <div className="flex-shrink-0 w-20 h-20 rounded-3xl bg-brand-purple/10 flex items-center justify-center">
                    <ShieldCheck className="w-10 h-10 text-brand-purple" />
                  </div>
                  <div className="text-center md:text-left">
                    <h4 className="text-2xl font-bold text-brand-dark mb-4">Professional Access Model</h4>
                    <p className="text-gray-500 text-lg leading-relaxed">
                      Our strategies are accessible via a transparent subscription-based model. 
                      This structure aligns our interests with client success, providing 
                      ongoing access to strategy refinements and algorithmic updates 
                      without substantial upfront capital commitments.
                    </p>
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
