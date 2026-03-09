import { useState, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  ChevronDown, 
  DollarSign, 
  Zap,
  ShieldCheck,
  Target
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Cell
} from 'recharts';

type StrategyMode = 'conservative' | 'balanced' | 'aggressive';
type CompoundingFrequency = 'monthly' | 'quarterly' | 'yearly';

const STRATEGY_CONFIG = {
  conservative: { label: 'Conservative', defaultReturn: 8, color: '#0ea5e9' },
  balanced: { label: 'Balanced', defaultReturn: 15, color: '#06b6d4' },
  aggressive: { label: 'Aggressive', defaultReturn: 25, color: '#14b8a6' }
};

const FREQUENCY_MAP = {
  monthly: 12,
  quarterly: 4,
  yearly: 1
};

export default function EarnSimulator() {
  const [mode, setMode] = useState<StrategyMode>('balanced');
  const [startingCapital, setStartingCapital] = useState<number>(50000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(1000);
  const [annualReturn, setAnnualReturn] = useState<number>(15);
  const [period, setPeriod] = useState<number>(10);
  const [frequency, setFrequency] = useState<CompoundingFrequency>('monthly');

  // Sync annual return when mode changes
  useEffect(() => {
    setAnnualReturn(STRATEGY_CONFIG[mode].defaultReturn);
  }, [mode]);

  const simulationData = useMemo(() => {
    const data = [];
    const n = FREQUENCY_MAP[frequency];
    const r = annualReturn / 100 / n;
    
    let currentBalance = startingCapital;
    let totalInvested = startingCapital;
    let totalProfit = 0;
    let totalContributions = 0;

    // Initial state (Year 0)
    data.push({
      year: 0,
      initial: startingCapital,
      contributions: 0,
      profit: 0,
      total: startingCapital
    });

    for (let year = 1; year <= period; year++) {
      for (let i = 0; i < n; i++) {
        const periodContribution = (monthlyContribution * 12) / n;
        currentBalance += periodContribution;
        totalContributions += periodContribution;
        totalInvested += periodContribution;

        const interest = currentBalance * r;
        currentBalance += interest;
        totalProfit += interest;
      }

      data.push({
        year,
        initial: startingCapital,
        contributions: Math.round(totalContributions),
        profit: Math.round(totalProfit),
        total: Math.round(currentBalance)
      });
    }

    return data;
  }, [startingCapital, monthlyContribution, annualReturn, period, frequency]);

  const finalMetrics = useMemo(() => {
    const last = simulationData[simulationData.length - 1];
    const monthlyProfit = (last.total * (annualReturn / 100)) / 12;
    const totalInvested = startingCapital + (monthlyContribution * 12 * period);

    return {
      projectedValue: last.total,
      estimatedMonthlyProfit: monthlyProfit,
      totalInvested
    };
  }, [simulationData, annualReturn, startingCapital, monthlyContribution, period]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <section id="earn-simulator" className="bg-white py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* TOP SECTION: Two-column introduction */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 text-cyan-600 text-xs font-bold uppercase tracking-widest mb-4"
            >
              <Zap className="w-3 h-3" />
              Growth Simulator
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-bold text-brand-dark tracking-tight leading-[1.1]">
              Visualize Your <br />
              <span className="text-cyan-600">Portfolio Potential</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-gray-500 text-lg leading-relaxed">
              Experience the power of institutional-grade quantitative strategies. Simulate how systematic trading and compounding returns can transform your digital asset portfolio over time.
            </p>
          </div>
        </div>

        {/* MAIN SECTION (TWO COLUMN GRID) */}
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-12 items-start">
          {/* LEFT SIDE (70% width) */}
          <div className="lg:col-span-7 space-y-8">
            {/* INLINE METRICS ABOVE CHART */}
            <div className="flex flex-wrap gap-8 md:gap-16 pb-8 border-b border-gray-100">
              <div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Projected Value</div>
                <div className="text-3xl font-black text-brand-dark tracking-tight">{formatCurrency(finalMetrics.projectedValue)}</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Monthly Profit</div>
                <div className="text-3xl font-black text-cyan-600 tracking-tight">{formatCurrency(finalMetrics.estimatedMonthlyProfit)}</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Invested</div>
                <div className="text-3xl font-black text-gray-400 tracking-tight">{formatCurrency(finalMetrics.totalInvested)}</div>
              </div>
            </div>

            {/* CHART AREA */}
            <div className="h-[500px] w-full pt-4">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-100"></div>
                    <span>Initial</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-300"></div>
                    <span>Contributions</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-600"></div>
                    <span>Profit</span>
                  </div>
                </div>
              </div>
              
              <div className="h-full w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={simulationData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="0" vertical={false} stroke="#f3f4f6" />
                    <XAxis 
                      dataKey="year" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: 600 }}
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: 600 }}
                      tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                    />
                    <Tooltip 
                      cursor={{ fill: '#f9fafb' }}
                      contentStyle={{ borderRadius: '16px', border: '1px solid #f3f4f6', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '16px' }}
                      formatter={(value: number) => [formatCurrency(value), '']}
                      labelFormatter={(label) => `Year ${label}`}
                    />
                    <Bar dataKey="initial" stackId="a" fill="#ecfeff" barSize={32} />
                    <Bar dataKey="contributions" stackId="a" fill="#a5f3fc" barSize={32} />
                    <Bar dataKey="profit" stackId="a" fill="#0891b2" radius={[4, 4, 0, 0]} barSize={32} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE (30% width) - Compact Controls */}
          <div className="lg:col-span-3">
            <div className="bg-gray-50/50 p-8 rounded-[32px] border border-gray-100 space-y-8">
              {/* 1. Strategy Mode */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Strategy Mode</label>
                <div className="flex p-1 bg-white rounded-xl border border-gray-100">
                  {(Object.keys(STRATEGY_CONFIG) as StrategyMode[]).map((s) => (
                    <button
                      key={s}
                      onClick={() => setMode(s)}
                      className={`flex-1 py-2.5 rounded-lg text-[10px] font-bold transition-all ${
                        mode === s 
                          ? 'bg-cyan-600 text-white shadow-sm' 
                          : 'text-gray-400 hover:text-gray-600'
                      }`}
                    >
                      {STRATEGY_CONFIG[s].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Starting Capital */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Starting Capital</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-sm">$</span>
                  <input 
                    type="number"
                    value={startingCapital}
                    onChange={(e) => setStartingCapital(Math.max(0, Number(e.target.value)))}
                    className="w-full bg-white border border-gray-100 rounded-xl pl-8 pr-4 py-3.5 font-bold text-brand-dark text-sm focus:ring-2 focus:ring-cyan-500/10 outline-none transition-all"
                  />
                </div>
              </div>

              {/* 3. Monthly Contribution */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Monthly Contribution</label>
                <div className="flex gap-1.5 mb-3">
                  {[0, 500, 1000].map(val => (
                    <button 
                      key={val}
                      onClick={() => setMonthlyContribution(val)}
                      className={`flex-1 py-2 rounded-lg text-[10px] font-bold transition-colors ${monthlyContribution === val ? 'bg-cyan-100 text-cyan-700' : 'bg-white border border-gray-100 text-gray-400 hover:bg-gray-50'}`}
                    >
                      ${val}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-sm">$</span>
                  <input 
                    type="number"
                    value={monthlyContribution}
                    onChange={(e) => setMonthlyContribution(Math.max(0, Number(e.target.value)))}
                    className="w-full bg-white border border-gray-100 rounded-xl pl-8 pr-4 py-3.5 font-bold text-brand-dark text-sm focus:ring-2 focus:ring-cyan-500/10 outline-none transition-all"
                  />
                </div>
              </div>

              {/* 4. Expected Annual Return */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Annual Return</label>
                  <span className="text-cyan-600 font-bold text-sm">{annualReturn}%</span>
                </div>
                <input 
                  type="range"
                  min="5"
                  max="60"
                  value={annualReturn}
                  onChange={(e) => setAnnualReturn(Number(e.target.value))}
                  className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
                />
              </div>

              {/* 5. Investment Period */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Period</label>
                  <span className="text-cyan-600 font-bold text-sm">{period} Years</span>
                </div>
                <input 
                  type="range"
                  min="1"
                  max="20"
                  value={period}
                  onChange={(e) => setPeriod(Number(e.target.value))}
                  className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
                />
              </div>

              {/* 6. Compounding Frequency */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Compounding</label>
                <div className="relative group">
                  <select 
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value as CompoundingFrequency)}
                    className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3.5 font-bold text-brand-dark text-sm appearance-none outline-none focus:ring-2 focus:ring-cyan-500/10 transition-all cursor-pointer"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div className="pt-2">
                <div className="p-4 bg-white rounded-xl border border-gray-100 flex gap-3">
                  <ShieldCheck className="w-4 h-4 text-cyan-600 shrink-0" />
                  <p className="text-[10px] text-gray-500 leading-relaxed">
                    Quantitative strategies optimized for consistent performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM Disclaimer */}
        <div className="mt-16 pt-8 border-t border-gray-50">
          <p className="text-[10px] text-gray-400 font-medium italic text-center">
            Projected results are estimates based on selected parameters and do not guarantee future performance.
          </p>
        </div>
      </div>
    </section>
  );
}
