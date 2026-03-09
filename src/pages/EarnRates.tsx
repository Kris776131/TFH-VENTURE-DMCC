import { motion } from "motion/react";
import { ArrowUpRight, TrendingUp, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const RATES = [
  { asset: "Bitcoin", symbol: "BTC", color: "#F7931A", apy: "8.00%", type: "Crypto", icon: "₿" },
  { asset: "Ethereum", symbol: "ETH", color: "#627EEA", apy: "8.00%", type: "Crypto", icon: "Ξ" },
  { asset: "Tether", symbol: "USDT", color: "#26A17B", apy: "13.00%", type: "Stablecoin", icon: "₮" },
  { asset: "USD Coin", symbol: "USDC", color: "#2775CA", apy: "13.00%", type: "Stablecoin", icon: "$" },
  { asset: "Solana", symbol: "SOL", color: "#14F195", apy: "6.50%", type: "Crypto", icon: "S" },
  { asset: "Polkadot", symbol: "DOT", color: "#E6007A", apy: "11.00%", type: "Crypto", icon: "P" },
];

export default function EarnRates() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-[#00FFC2] text-sm font-medium mb-6 border border-[#00FFC2]/30"
          >
            <TrendingUp className="w-4 h-4" />
            Live Yield Rates
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
          >
            Institutional <span className="text-[#00FFC2]">Returns</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Transparent, daily-compounding yields powered by our market-neutral strategies and over-collateralized lending.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="p-6 text-sm font-medium text-gray-400 uppercase tracking-wider">Asset</th>
                  <th className="p-6 text-sm font-medium text-gray-400 uppercase tracking-wider">Type</th>
                  <th className="p-6 text-sm font-medium text-gray-400 uppercase tracking-wider">Max APY</th>
                  <th className="p-6 text-sm font-medium text-gray-400 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {RATES.map((rate, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors group">
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div 
                          className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl text-white shadow-lg"
                          style={{ backgroundColor: rate.color }}
                        >
                          {rate.icon}
                        </div>
                        <div>
                          <div className="font-bold text-white text-lg">{rate.asset}</div>
                          <div className="text-gray-400 text-sm">{rate.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="px-3 py-1 rounded-full bg-white/10 text-gray-300 text-xs font-medium">
                        {rate.type}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className="text-2xl font-bold text-[#00FFC2]">{rate.apy}</div>
                    </td>
                    <td className="p-6 text-right">
                      <Link to="/dashboard" className="px-6 py-2 bg-white/10 text-white font-medium rounded-xl hover:bg-[#00FFC2] hover:text-black transition-colors inline-flex items-center gap-2">
                        Deposit <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="mt-12 flex items-center justify-center gap-2 text-gray-500 text-sm">
          <Shield className="w-4 h-4" /> Rates are subject to market conditions. Assets are secured by institutional custodians.
        </div>
      </div>
    </div>
  );
}
