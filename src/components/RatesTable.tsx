import { motion } from "motion/react";
import { ArrowRight, TrendingUp } from "lucide-react";
import { useOutletContext } from "react-router-dom";

const ASSETS = [
  { name: "Bitcoin", symbol: "BTC", rate: "7%", color: "text-[#F7931A]", bg: "bg-[#F7931A]/10" },
  { name: "Ethereum", symbol: "ETH", rate: "8%", color: "text-[#627EEA]", bg: "bg-[#627EEA]/10" },
  { name: "Tether", symbol: "USDT", rate: "16%", color: "text-[#26A17B]", bg: "bg-[#26A17B]/10" },
  { name: "USD Coin", symbol: "USDC", rate: "14%", color: "text-[#2775CA]", bg: "bg-[#2775CA]/10" },
  { name: "Solana", symbol: "SOL", rate: "8%", color: "text-[#14F195]", bg: "bg-[#14F195]/10" },
  { name: "Polygon", symbol: "MATIC", rate: "10%", color: "text-[#8247E5]", bg: "bg-[#8247E5]/10" },
];

export default function RatesTable() {
  const { openContact } = useOutletContext<{ openContact: () => void }>();
  return (
    <section id="rates-table" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-brand-dark mb-4"
          >
            Earn on Your Terms
          </motion.h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Get industry-leading yields on your digital assets with flexible and fixed-term products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ASSETS.map((asset, idx) => (
            <motion.div
              key={asset.symbol}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="flex items-center justify-between mb-8">
                <div className={`w-14 h-14 ${asset.bg} rounded-2xl flex items-center justify-center text-2xl font-bold ${asset.color}`}>
                  {asset.symbol === "BTC" ? "₿" : asset.symbol === "ETH" ? "Ξ" : asset.symbol === "USDT" ? "₮" : asset.symbol === "USDC" ? "C" : asset.symbol[0]}
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Up to</div>
                  <div className="text-3xl font-black text-brand-dark">{asset.rate}</div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-2">{asset.name}</h3>
              <p className="text-gray-500 text-sm mb-6">Earn daily interest on your {asset.symbol} holdings with zero lock-up periods.</p>
              <div className="flex items-center gap-2 text-brand-rose font-bold text-sm group-hover:gap-3 transition-all">
                View Details <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button 
            onClick={openContact}
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-dark text-white font-bold rounded-2xl hover:bg-brand-rose transition-all shadow-lg"
          >
            View All 60+ Assets <TrendingUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
