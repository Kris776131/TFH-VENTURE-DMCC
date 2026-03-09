import { motion } from "motion/react";
import { Cpu, Activity, Zap, ShieldAlert, ArrowRight } from "lucide-react";
import { Link, useOutletContext } from "react-router-dom";
import { MouseEvent } from "react";
import { useAppContext } from "../context/AppContext";

const MODELS = [
  { name: "Alpha-V1", type: "Volatility Regression", status: "Active", latency: "1.2ms", return: "+24.8%", risk: "Low" },
  { name: "Beta-Neutral", type: "Statistical Arbitrage", status: "Active", latency: "0.8ms", return: "+18.2%", risk: "Low" },
  { name: "Gamma-Core", type: "Options Market Making", status: "Active", latency: "2.1ms", return: "+31.5%", risk: "Medium" },
  { name: "Delta-Flow", type: "Orderbook Imbalance", status: "Active", latency: "0.5ms", return: "+42.1%", risk: "High" },
  { name: "Theta-Decay", type: "Yield Farming Optimization", status: "Training", latency: "-", return: "Est. +15%", risk: "Low" },
];

export default function AIQuantModels() {
  const { requireAuth } = useOutletContext<{ requireAuth: () => void }>();
  const { user } = useAppContext();

  const handleProtectedAction = (e: MouseEvent, path: string) => {
    if (!user) {
      e.preventDefault();
      requireAuth();
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0510] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6 border border-cyan-500/30"
            >
              <Cpu className="w-4 h-4" />
              Model Architecture
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold text-white tracking-tight"
            >
              Active <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-cyan-400">Algorithms</span>
            </motion.h1>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link 
              to="/ai-quant/login" 
              onClick={(e) => handleProtectedAction(e, "/ai-quant/login")}
              className="px-6 py-3 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-colors inline-flex items-center gap-2 border border-white/10"
            >
              Connect API <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <Activity className="w-8 h-8 text-cyan-400 mb-4" />
            <div className="text-gray-400 text-sm mb-1">Total Alpha Generated</div>
            <div className="text-3xl font-bold text-white">+24.8%</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <Zap className="w-8 h-8 text-brand-purple mb-4" />
            <div className="text-gray-400 text-sm mb-1">Avg Execution Latency</div>
            <div className="text-3xl font-bold text-white">1.1ms</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <ShieldAlert className="w-8 h-8 text-brand-rose mb-4" />
            <div className="text-gray-400 text-sm mb-1">Risk Hedging</div>
            <div className="text-3xl font-bold text-white">Active</div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="p-6 text-sm font-medium text-gray-400 uppercase tracking-wider">Model Name</th>
                  <th className="p-6 text-sm font-medium text-gray-400 uppercase tracking-wider">Strategy Type</th>
                  <th className="p-6 text-sm font-medium text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="p-6 text-sm font-medium text-gray-400 uppercase tracking-wider">Latency</th>
                  <th className="p-6 text-sm font-medium text-gray-400 uppercase tracking-wider">YTD Return</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {MODELS.map((model, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="p-6">
                      <div className="font-bold text-white">{model.name}</div>
                      <div className="text-xs text-gray-500 mt-1">Risk: {model.risk}</div>
                    </td>
                    <td className="p-6 text-gray-300">{model.type}</td>
                    <td className="p-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${model.status === 'Active' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-brand-purple/20 text-purple-400'}`}>
                        {model.status}
                      </span>
                    </td>
                    <td className="p-6 text-gray-300 font-mono">{model.latency}</td>
                    <td className="p-6">
                      <div className="font-bold text-white">{model.return}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
