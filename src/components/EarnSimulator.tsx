import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Info, TrendingUp, ChevronDown, ShieldCheck, ArrowRight } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';

const RATE_TABLE = {
  flexible: {
    BTC: 0.0525,
    ETH: 0.0625,
    USDT: 0.11,
    USDC: 0.09
  },
  fixed: {
    BTC: 0.07,
    ETH: 0.08,
    USDT: 0.12,
    USDC: 0.10
  }
};

const ASSETS = ['BTC', 'ETH', 'USDT', 'USDC'] as const;
type AssetType = typeof ASSETS[number];

const FREQUENCIES = [
  { label: 'Monthly', value: 12 },
  { label: 'Weekly', value: 52 },
  { label: 'Daily', value: 365 }
];

export default function EarnSimulator() {
  const { openContact } = useOutletContext<{ openContact: () => void }>();
  const [product, setProduct] = useState<'flexible' | 'fixed'>('flexible');
  const [asset, setAsset] = useState<AssetType>('BTC');
  const [amount, setAmount] = useState<number>(10000);
  const [contribution, setContribution] = useState<number>(500);
  const [frequency, setFrequency] = useState<number>(12);
  const [years, setYears] = useState<number>(5);

  const results = useMemo(() => {
    const apy = RATE_TABLE[product][asset];
    const r = apy / frequency;
    const n = frequency * years;
    const p = amount;
    const pmt = contribution;
    
    const futureValuePrincipal = p * Math.pow(1 + r, n);
    const futureValueAnnuity = r === 0 ? pmt * n : pmt * ((Math.pow(1 + r, n) - 1) / r);
    const totalBalance = futureValuePrincipal + futureValueAnnuity;
    const monthlyInterest = (totalBalance * apy) / 12;

    return {
      apy: apy * 100,
      totalBalance,
      monthlyInterest
    };
  }, [product, asset, amount, contribution, frequency, years]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  const assetIcons: Record<AssetType, string> = {
    BTC: "₿",
    ETH: "Ξ",
    USDT: "₮",
    USDC: "C"
  };

  const assetColors: Record<AssetType, string> = {
    BTC: "text-[#F7931A]",
    ETH: "text-[#627EEA]",
    USDT: "text-[#26A17B]",
    USDC: "text-[#2775CA]"
  };

  return (
    <section id="earn-simulator" className="bg-white py-24 relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-rose/10 text-brand-rose text-xs font-bold uppercase tracking-widest mb-4"
          >
            <TrendingUp className="w-3 h-3" />
            Yield Calculator
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-4 tracking-tight">
            Calculate Your Passive Income
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Estimate your potential earnings based on our current institutional rates and compounding frequency.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Asset Rates List */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-xl font-bold text-brand-dark mb-6 flex items-center gap-2">
              <Info className="w-5 h-5 text-gray-400" />
              Current Annual Rates
            </h3>
            <div className="space-y-3">
              {ASSETS.map((a) => (
                <button
                  key={a}
                  onClick={() => setAsset(a)}
                  className={`w-full flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 ${
                    asset === a 
                      ? 'bg-brand-dark text-white border-brand-dark shadow-xl scale-[1.02]' 
                      : 'bg-gray-50 text-gray-600 border-gray-100 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl font-bold ${asset === a ? 'text-white' : assetColors[a]}`}>
                      {assetIcons[a]}
                    </div>
                    <div className="text-left">
                      <div className="font-bold">{a}</div>
                      <div className={`text-xs ${asset === a ? 'text-gray-400' : 'text-gray-500'}`}>Digital Asset</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-black ${asset === a ? 'text-white' : 'text-brand-dark'}`}>
                      {(RATE_TABLE[product][a] * 100).toFixed(2)}%
                    </div>
                    <div className={`text-[10px] uppercase tracking-widest font-bold ${asset === a ? 'text-gray-400' : 'text-gray-500'}`}>
                      Max APY
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="flex gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
                <p className="text-sm text-blue-800 leading-relaxed">
                  Rates are updated daily based on market conditions and institutional demand. All assets are fully insured.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Calculator Tool */}
          <div className="lg:col-span-8">
            <div className="bg-gray-50 rounded-[40px] p-8 md:p-12 border border-gray-100 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                
                {/* Inputs */}
                <div className="space-y-8">
                  {/* Product Selection */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Product Type</label>
                    <div className="flex p-1 bg-gray-200/50 rounded-xl">
                      <button
                        onClick={() => setProduct('flexible')}
                        className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
                          product === 'flexible' ? 'bg-white text-brand-dark shadow-sm' : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        Flexible
                      </button>
                      <button
                        onClick={() => setProduct('fixed')}
                        className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
                          product === 'fixed' ? 'bg-white text-brand-dark shadow-sm' : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        Fixed-term
                      </button>
                    </div>
                  </div>

                  {/* Initial Amount */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Initial Deposit</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                      <input 
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
                        className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3 font-bold text-brand-dark focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Recurring */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Monthly Addition</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                      <input 
                        type="number"
                        value={contribution}
                        onChange={(e) => setContribution(Math.max(0, Number(e.target.value)))}
                        className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3 font-bold text-brand-dark focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Time Horizon */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Time Horizon</label>
                      <span className="text-brand-rose font-bold">{years} Years</span>
                    </div>
                    <input 
                      type="range"
                      min="1"
                      max="30"
                      value={years}
                      onChange={(e) => setYears(Number(e.target.value))}
                      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-rose"
                    />
                  </div>
                </div>

                {/* Results Display */}
                <div className="bg-brand-dark rounded-[32px] p-8 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-rose/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                  
                  <div className="space-y-8 relative z-10">
                    <div>
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Projected Balance</div>
                      <div className="text-4xl md:text-5xl font-black tracking-tight">
                        {formatCurrency(results.totalBalance)}
                      </div>
                    </div>

                    <div className="h-px bg-white/10"></div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Monthly Earn</div>
                        <div className="text-xl font-bold">{formatCurrency(results.monthlyInterest)}</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Growth</div>
                        <div className="text-xl font-bold text-green-400">
                          +{(results.totalBalance / (amount + (contribution * frequency * years)) * 100 - 100).toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-white/10 text-[10px] text-gray-400 leading-relaxed font-medium">
                    * This calculation is for estimation purposes only. Actual yields may vary based on market conditions and specific product terms.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section CTA removed as per user request to keep this as an estimation-only tool */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-400 font-medium italic">
            * Calculations are based on current market rates and are for estimation purposes only.
          </p>
        </div>
      </div>
    </section>
  );
}
