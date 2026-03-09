import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from "recharts";
import { 
  Wallet, 
  TrendingUp, 
  ArrowRightLeft, 
  ExternalLink, 
  ChevronRight,
  Activity,
  Shield,
  Clock,
  AlertCircle,
  CheckCircle2,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  Search,
  Filter,
  Calculator,
  Briefcase,
  Globe,
  PieChart,
  Users,
  Building2,
  Zap
} from "lucide-react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "earn" | "borrow" | "ai-quant" | "advisory">("overview");

  const TABS = [
    { id: "overview", label: "Overview", icon: Activity },
    { id: "earn", label: "Earn", icon: TrendingUp },
    { id: "borrow", label: "Borrow", icon: ArrowRightLeft },
    { id: "ai-quant", label: "AI Quant", icon: Zap },
    { id: "advisory", label: "Advisory", icon: Briefcase },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-brand-dark pt-20 sm:pt-24 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-brand-dark dark:text-white mb-2">Welcome back, TFH-2026-000001</h1>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">Manage your digital assets and track your portfolio performance.</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-brand-dark dark:bg-white text-white dark:text-brand-dark shadow-md"
                  : "bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "overview" && <OverviewTab setActiveTab={setActiveTab} />}
            {activeTab === "earn" && <EarnTab />}
            {activeTab === "borrow" && <BorrowTab />}
            {activeTab === "ai-quant" && <AIQuantTab />}
            {activeTab === "advisory" && <AdvisoryTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function AdvisoryTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
            <Briefcase className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Active Mandates</span>
          </div>
          <div className="text-3xl font-bold text-brand-dark dark:text-white">0</div>
          <div className="text-xs text-gray-400 font-medium mt-1">No active advisory requests</div>
        </div>
        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
            <Globe className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Global Network</span>
          </div>
          <div className="text-xl font-bold text-brand-dark dark:text-white">EMEA / Asia</div>
          <div className="text-xs text-gray-400 font-medium mt-1">Institutional access enabled</div>
        </div>
        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
            <PieChart className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Portfolio Health</span>
          </div>
          <div className="text-xl font-bold text-brand-dark dark:text-white">N/A</div>
          <div className="text-xs text-gray-400 font-medium mt-1">Connect assets to analyze</div>
        </div>
      </div>

      <div className="bg-brand-dark dark:bg-white/5 text-white p-8 sm:p-12 rounded-[2.5rem] relative overflow-hidden border border-white/10">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Globe className="w-full h-full scale-150 translate-x-1/4 translate-y-1/4" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Bespoke Digital Asset Advisory</h2>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            Our advisory team provides institutional-grade guidance for complex digital asset requirements, from OTC execution to global portfolio strategy.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-white dark:bg-white text-brand-dark font-bold rounded-2xl hover:bg-gray-100 transition-all shadow-xl">
              Request Consultation
            </button>
            <Link 
              to="/advisory"
              className="px-8 py-4 bg-white/10 text-white font-bold rounded-2xl hover:bg-white/20 transition-all border border-white/10"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
          <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-6">Recent Insights</h3>
          <div className="space-y-4">
            {[
              { title: "Market Outlook: Q2 2024", date: "Mar 15, 2024", category: "Research" },
              { title: "Institutional Adoption Trends", date: "Mar 10, 2024", category: "Analysis" },
              { title: "Regulatory Update: UAE DMCC", date: "Mar 05, 2024", category: "Compliance" }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group border border-transparent hover:border-gray-100 dark:hover:border-white/10">
                <div>
                  <div className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-1">{item.category}</div>
                  <div className="font-bold text-brand-dark dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">{item.title}</div>
                </div>
                <div className="text-sm text-gray-400">{item.date}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
          <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-6">Advisory Services</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Institutional", icon: Building2 },
              { label: "Individual", icon: Users },
              { label: "OTC Desk", icon: Briefcase },
              { label: "Portfolio", icon: PieChart }
            ].map((service, idx) => (
              <Link
                key={idx}
                to={`/advisory/${service.label.toLowerCase().replace(' ', '-')}`}
                className="p-6 rounded-2xl border border-gray-100 dark:border-white/10 hover:border-emerald-200 dark:hover:border-emerald-500/50 hover:bg-emerald-50/30 dark:hover:bg-emerald-500/5 transition-all group"
              >
                <service.icon className="w-6 h-6 text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 mb-3 transition-colors" />
                <div className="font-bold text-brand-dark dark:text-white">{service.label}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Tab Components ---

function OverviewTab({ setActiveTab }: { setActiveTab: (tab: any) => void }) {
  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      <div className="bg-white dark:bg-gray-900 p-6 sm:p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
        <h2 className="text-base sm:text-lg font-bold text-brand-dark dark:text-white mb-4 sm:mb-6">Total Portfolio Value</h2>
        <div className="text-4xl sm:text-5xl font-light text-brand-dark dark:text-white mb-2">$0.00</div>
        <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">Your portfolio is currently empty. Start by exploring our products below.</p>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <ProductCard
          title="Earn"
          description="Deposit your assets and earn interest"
          icon={TrendingUp}
          onClick={() => setActiveTab("earn")}
          color="bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400"
        />
        <ProductCard
          title="Borrow"
          description="Get a loan without selling your assets"
          icon={ArrowRightLeft}
          onClick={() => setActiveTab("borrow")}
          color="bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400"
        />
        <ProductCard
          title="AI Quant"
          description="Non-custodial API trading with institutional AI models"
          icon={Activity}
          onClick={() => setActiveTab("ai-quant")}
          color="bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400"
        />
        <ProductCard
          title="Advisory"
          description="Bespoke digital asset consulting and OTC services"
          icon={Briefcase}
          onClick={() => setActiveTab("advisory")}
          color="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        />
      </div>
    </div>
  );
}

function EarnTab() {
  const [searchQuery, setSearchQuery] = useState("");
  const [hideZero, setHideZero] = useState(false);

  const assets = [
    { id: 'BTC', name: 'Bitcoin', symbol: 'BTC', balance: '0.00', value: '$0.00', apy: '7.00%', earned: '$0.00', icon: '₿', color: 'text-[#F7931A]' },
    { id: 'ETH', name: 'Ethereum', symbol: 'ETH', balance: '0.00', value: '$0.00', apy: '8.00%', earned: '$0.00', icon: 'Ξ', color: 'text-[#627EEA]' },
    { id: 'USDT', name: 'Tether', symbol: 'USDT', balance: '0.00', value: '$0.00', apy: '12.00%', earned: '$0.00', icon: '₮', color: 'text-[#26A17B]' },
    { id: 'USDC', name: 'USD Coin', symbol: 'USDC', balance: '0.00', value: '$0.00', apy: '10.00%', earned: '$0.00', icon: 'C', color: 'text-[#2775CA]' },
    { id: 'SOL', name: 'Solana', symbol: 'SOL', balance: '0.00', value: '$0.00', apy: '8.00%', earned: '$0.00', icon: 'S', color: 'text-[#14F195]' },
    { id: 'MATIC', name: 'Polygon', symbol: 'MATIC', balance: '0.00', value: '$0.00', apy: '10.00%', earned: '$0.00', icon: 'P', color: 'text-[#8247E5]' },
    { id: 'XRP', name: 'XRP', symbol: 'XRP', balance: '0.00', value: '$0.00', apy: '6.00%', earned: '$0.00', icon: 'X', color: 'text-[#23292F]' },
  ];

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         asset.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesZero = hideZero ? parseFloat(asset.balance) > 0 : true;
    return matchesSearch && matchesZero;
  });

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Total Interest Earned</span>
          </div>
          <div className="text-3xl font-bold text-brand-dark dark:text-white">$0.00</div>
          <div className="text-xs text-green-500 font-medium mt-1">+$0.00 today</div>
        </div>
        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
            <Wallet className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Active Assets</span>
          </div>
          <div className="text-3xl font-bold text-brand-dark dark:text-white">
            {assets.filter(a => parseFloat(a.balance) > 0).length}
          </div>
          <div className="text-xs text-gray-400 font-medium mt-1">Across all networks</div>
        </div>
        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
            <Clock className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Fixed Terms</span>
          </div>
          <div className="text-3xl font-bold text-brand-dark dark:text-white">0</div>
          <div className="text-xs text-gray-400 font-medium mt-1">No active terms</div>
        </div>
      </div>

      {/* Earn Simulator */}
      <EarnSimulator assets={assets} />

      {/* Assets Table */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden">
        <div className="p-6 border-bottom border-gray-100 dark:border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search assets..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white text-sm"
            />
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={hideZero}
                onChange={(e) => setHideZero(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-brand-purple focus:ring-brand-purple"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">Hide zero balances</span>
            </label>
            <button className="p-2 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
              <Filter className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 dark:bg-white/5 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-y border-gray-100 dark:border-white/5">
                <th className="px-6 py-4">Asset</th>
                <th className="px-6 py-4">Balance</th>
                <th className="px-6 py-4">Interest Rate</th>
                <th className="px-6 py-4">Interest Earned</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
              {filteredAssets.map((asset) => (
                <tr key={asset.id} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-2xl bg-gray-100 dark:bg-white/5 flex items-center justify-center text-xl font-bold ${asset.color}`}>
                        {asset.icon}
                      </div>
                      <div>
                        <div className="font-bold text-brand-dark dark:text-white">{asset.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{asset.symbol}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="font-bold text-brand-dark dark:text-white">{asset.balance} {asset.symbol}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{asset.value}</div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-bold">
                      <TrendingUp className="w-3 h-3" />
                      {asset.apy}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="font-bold text-brand-dark dark:text-white">{asset.earned}</div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="flex items-center gap-1.5 px-3 py-2 bg-brand-dark dark:bg-white text-white dark:text-brand-dark text-[10px] font-bold rounded-lg hover:scale-105 transition-all">
                        <Plus className="w-3 h-3" />
                        Top Up
                      </button>
                      <button className="flex items-center gap-1.5 px-3 py-2 bg-gray-100 dark:bg-white/5 text-brand-dark dark:text-white text-[10px] font-bold rounded-lg hover:bg-gray-200 dark:hover:bg-white/10 transition-all border border-gray-200 dark:border-white/10">
                        <Clock className="w-3 h-3" />
                        Fixed Terms
                      </button>
                      <button className="flex items-center gap-1.5 px-3 py-2 bg-gray-100 dark:bg-white/5 text-brand-dark dark:text-white text-[10px] font-bold rounded-lg hover:bg-gray-200 dark:hover:bg-white/10 transition-all border border-gray-200 dark:border-white/10">
                        <ArrowRightLeft className="w-3 h-3" />
                        Transfer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function EarnSimulator({ assets }: { assets: any[] }) {
  const [selectedAsset, setSelectedAsset] = useState(assets[0]);
  const [startingAmount, setStartingAmount] = useState(100000);
  const [additionalFunds, setAdditionalFunds] = useState(1000);
  const [years, setYears] = useState(16);
  const [term, setTerm] = useState<"flex" | "fixed">("flex");

  const apy = parseFloat(selectedAsset.apy) + (term === "fixed" ? 2 : 0);
  
  const chartData = useMemo(() => {
    const data = [];
    const monthlyRate = (apy / 100) / 12;
    let currentBalance = startingAmount;
    let totalPrincipal = startingAmount;
    let totalAdditional = 0;

    for (let year = 1; year <= years; year++) {
      for (let month = 1; month <= 12; month++) {
        currentBalance = (currentBalance + additionalFunds) * (1 + monthlyRate);
        totalAdditional += additionalFunds;
      }
      
      const interest = currentBalance - totalPrincipal - totalAdditional;
      
      data.push({
        year,
        principal: Math.round(totalPrincipal),
        additional: Math.round(totalAdditional),
        interest: Math.round(interest),
        total: Math.round(currentBalance)
      });
    }
    return data;
  }, [startingAmount, additionalFunds, years, apy]);

  const finalData = chartData[chartData.length - 1] || { total: 0, interest: 0 };
  const monthlyInterestByEnd = (finalData.total * (apy / 100)) / 12;

  return (
    <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-2xl overflow-hidden p-8 sm:p-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left: Content & Chart */}
        <div className="lg:col-span-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-brand-dark dark:text-white leading-tight mb-6">
                See the potential of your portfolio.
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                Watch the power of compounding interest unfold with our savings options.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-12 items-start md:items-end justify-end">
              <div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Total balance over {years} years</div>
                <div className="text-4xl font-bold text-[#00A699]">
                  ${(finalData.total / 1000).toFixed(2)}K
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Projected monthly interest by year {years}</div>
                <div className="text-4xl font-bold text-[#00A699]">
                  ${Math.round(monthlyInterestByEnd).toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="year" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  label={{ value: 'Years', position: 'insideBottom', offset: -10, fill: '#9CA3AF', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  tickFormatter={(value) => `${value / 1000}K`}
                />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                />
                <Bar dataKey="principal" stackId="a" fill="#0A0A0A" radius={[0, 0, 0, 0]} />
                <Bar dataKey="additional" stackId="a" fill="#006D65" radius={[0, 0, 0, 0]} />
                <Bar dataKey="interest" stackId="a" fill="#00A699" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <p className="text-[10px] text-gray-400 leading-relaxed max-w-3xl">
            Projected returns are estimates based on your inputs and assume constant interest rates and asset prices, with principal and interest remaining in your account. These figures are for illustrative purposes only and are not intended as financial or legal advice. Actual performance may vary.
          </p>
        </div>

        {/* Right: Controls */}
        <div className="lg:col-span-4 space-y-8 bg-gray-50 dark:bg-white/5 p-8 rounded-[2rem]">
          {/* Product Toggle */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Savings product</label>
              <AlertCircle className="w-3 h-3 text-gray-300" />
            </div>
            <div className="flex p-1 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-white/10">
              <button 
                onClick={() => setTerm("flex")}
                className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${term === "flex" ? "bg-black text-white shadow-lg" : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"}`}
              >
                Flexible
              </button>
              <button 
                onClick={() => setTerm("fixed")}
                className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${term === "fixed" ? "bg-black text-white shadow-lg" : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"}`}
              >
                Fixed-term
              </button>
            </div>
          </div>

          {/* Asset Select */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Asset</label>
            </div>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                <span className={`text-xl ${selectedAsset.color}`}>{selectedAsset.icon}</span>
                <span className="font-bold text-brand-dark dark:text-white">{selectedAsset.name}</span>
              </div>
              <select 
                value={selectedAsset.id}
                onChange={(e) => setSelectedAsset(assets.find(a => a.id === e.target.value))}
                className="w-full pl-32 pr-12 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white font-bold appearance-none"
              >
                {assets.map(asset => (
                  <option key={asset.id} value={asset.id}>{asset.name}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                <span className="text-xs font-bold text-gray-400">up to {apy}%</span>
                <ChevronRight className="w-4 h-4 rotate-90 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Starting Amount */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Starting amount</label>
              <AlertCircle className="w-3 h-3 text-gray-300" />
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
              <input 
                type="text" 
                value={startingAmount.toLocaleString()}
                onChange={(e) => setStartingAmount(Number(e.target.value.replace(/,/g, '')) || 0)}
                className="w-full pl-8 pr-4 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white font-bold text-lg"
              />
            </div>
          </div>

          {/* Additional Funds */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Additional funds</label>
              <AlertCircle className="w-3 h-3 text-gray-300" />
            </div>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <select className="w-full pl-4 pr-10 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white font-bold appearance-none">
                  <option>Monthly</option>
                  <option>Weekly</option>
                  <option>Daily</option>
                </select>
                <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 rotate-90 text-gray-400 pointer-events-none" />
              </div>
              <div className="relative flex-[1.5]">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                <input 
                  type="text" 
                  value={additionalFunds.toLocaleString()}
                  onChange={(e) => setAdditionalFunds(Number(e.target.value.replace(/,/g, '')) || 0)}
                  className="w-full pl-8 pr-4 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white font-bold text-lg"
                />
              </div>
            </div>
          </div>

          {/* Years Slider */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Years</label>
              <div className="px-3 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-lg text-sm font-bold dark:text-white">
                {years}
              </div>
            </div>
            <div className="relative pt-4 pb-2">
              <input 
                type="range" 
                min="3" 
                max="30" 
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full h-1 bg-gray-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-black dark:accent-white"
              />
              <div className="flex justify-between mt-2 text-[10px] font-bold text-gray-400">
                <span>3</span>
                <span>30</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BorrowTab() {
  return (
    <div className="bg-white dark:bg-gray-900 p-8 sm:p-12 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm text-center max-w-3xl mx-auto w-full">
      <div className="w-20 h-20 bg-blue-50 dark:bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <ArrowRightLeft className="w-10 h-10 text-blue-600 dark:text-blue-400" />
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold text-brand-dark dark:text-white mb-4">Crypto-Backed Loans</h2>
      <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg mb-8">
        Get a loan without selling your assets. You can get crypto-backed loans on Nexo.
      </p>
      
      <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-2xl mb-8 text-left">
        <h3 className="font-bold text-brand-dark dark:text-white mb-4">How it works:</h3>
        <ul className="space-y-3 text-gray-600 dark:text-gray-400">
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-brand-dark dark:bg-white text-white dark:text-brand-dark flex items-center justify-center text-sm shrink-0">1</span>
            <span>Click the button below to visit Nexo via our referral link.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-brand-dark dark:bg-white text-white dark:text-brand-dark flex items-center justify-center text-sm shrink-0">2</span>
            <span>Sign up, complete KYC, and deposit your collateral on Nexo.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-brand-dark dark:bg-white text-white dark:text-brand-dark flex items-center justify-center text-sm shrink-0">3</span>
            <span>Execute your loan and manage repayments directly on the Nexo platform.</span>
          </li>
        </ul>
      </div>

      <a 
        href="https://nexo.com" 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-8 py-4 bg-brand-dark dark:bg-white text-white dark:text-brand-dark font-bold rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors text-lg"
      >
        Go to Nexo <ExternalLink className="w-5 h-5" />
      </a>
    </div>
  );
}

function AIQuantTab() {
  const [step, setStep] = useState<"intro" | "strategy" | "connect" | "monitoring">("intro");
  const [selectedStrategy, setSelectedStrategy] = useState<string | null>(null);
  const [selectedExchange, setSelectedExchange] = useState("binance");

  return (
    <div className="space-y-6">
      {step === "intro" && (
        <div className="bg-white dark:bg-gray-900 p-8 sm:p-12 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm text-center max-w-3xl mx-auto w-full">
          <div className="w-20 h-20 bg-purple-50 dark:bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Activity className="w-10 h-10 text-purple-600 dark:text-purple-400" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-dark dark:text-white mb-4">AI Quant Trading</h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg mb-8">
            Non-custodial, API-based investment platform. Keep your assets in
            your exchange account while our AI algorithms manage the trading.
            You maintain full ownership and withdrawal rights.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setStep("strategy")}
              className="px-8 py-4 bg-brand-dark dark:bg-white text-white dark:text-brand-dark font-bold rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
            >
              Get Started
            </button>
            <button className="px-8 py-4 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-white/10 transition-colors">
              View Strategy Guide
            </button>
          </div>
        </div>
      )}

      {step === "strategy" && (
        <div className="space-y-8 max-w-5xl mx-auto">
          <div className="text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-brand-dark dark:text-white mb-4">Select Your Strategy</h3>
            <p className="text-gray-500 dark:text-gray-400">Choose the AI model that best fits your investment goals and risk tolerance.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <StrategyCard 
              title="Hedge Pro" 
              tagline="Smart-grid · AI tune"
              target="Stable Growth" 
              risk="Low to Medium Risk"
              desc="A stable, optimized hedging strategy designed for consistent risk-adjusted returns. It utilizes smart-grid technology and AI-tuned parameters to protect your portfolio while capturing steady market gains."
              onSelect={() => {
                setSelectedStrategy("Hedge Pro");
                setStep("connect");
              }}
              icon="🛡️"
            />
            <StrategyCard 
              title="Circle Pro Supreme" 
              tagline="Smart-grid · AI tune"
              target="High Alpha" 
              risk="High Risk"
              desc="An aggressive rebalancing strategy using precision AI parameters. Designed for high-growth potential, it leverages market volatility through advanced smart-grid rebalancing to maximize alpha."
              onSelect={() => {
                setSelectedStrategy("Circle Pro Supreme");
                setStep("connect");
              }}
              recommended
              icon="🔥"
            />
          </div>
          <div className="text-center">
            <button onClick={() => setStep("intro")} className="text-sm text-gray-500 hover:text-brand-dark dark:hover:text-white">
              ← Back to Introduction
            </button>
          </div>
        </div>
      )}

      {step === "connect" && (
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm max-w-2xl mx-auto w-full">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-brand-dark dark:text-white">Connect API for {selectedStrategy}</h3>
            <button onClick={() => setStep("strategy")} className="text-sm text-brand-purple dark:text-purple-400 hover:underline">Change Strategy</button>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Exchange</label>
              <select 
                value={selectedExchange}
                onChange={(e) => setSelectedExchange(e.target.value)}
                className="w-full p-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-brand-dark outline-none dark:text-white"
              >
                <option value="binance" className="dark:bg-gray-900">Binance</option>
                <option value="bitget" className="dark:bg-gray-900">Bitget</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">API Key</label>
              <input type="text" className="w-full p-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-brand-dark outline-none dark:text-white" placeholder="Enter API Key" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Secret Key</label>
              <input type="password" className="w-full p-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-brand-dark outline-none dark:text-white" placeholder="Enter Secret Key" />
            </div>

            {selectedExchange === "bitget" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">API Password (Passphrase)</label>
                <input type="password" className="w-full p-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-brand-dark outline-none dark:text-white" placeholder="Enter API Password" />
              </motion.div>
            )}

            <div className="p-4 bg-yellow-50 dark:bg-yellow-500/10 border border-yellow-200 dark:border-yellow-500/20 rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Important:</strong> Ensure Spot/Futures trading is enabled, but <strong>Withdrawal MUST BE OFF</strong>. We will verify this before connecting.
              </p>
            </div>

            <button 
              onClick={() => setStep("monitoring")}
              className="w-full py-4 bg-brand-dark dark:bg-white text-white dark:text-brand-dark font-bold rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
            >
              Test Connection & Start Trading
            </button>
          </div>
        </div>
      )}

      {step === "monitoring" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h3 className="text-2xl font-bold text-brand-dark dark:text-white">AI Quant Dashboard</h3>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-white/10">Pause Trading</button>
              <button className="px-4 py-2 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 rounded-lg text-sm font-medium hover:bg-red-100 dark:hover:bg-red-500/20">Disconnect API</button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Total Asset Value</div>
              <div className="text-3xl font-bold text-brand-dark dark:text-white">$10,450.00</div>
              <div className="text-sm text-green-500 mt-2 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" /> +4.5% since start
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Current Strategy</div>
              <div className="text-xl font-bold text-brand-dark dark:text-white">{selectedStrategy}</div>
              <button onClick={() => setStep("strategy")} className="text-sm text-brand-purple dark:text-purple-400 hover:underline mt-2 inline-block">Change Strategy</button>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Next Performance Fee</div>
              <div className="text-xl font-bold text-brand-dark dark:text-white">At 10% Profit</div>
              <div className="w-full bg-gray-100 dark:bg-white/10 rounded-full h-2 mt-3">
                <div className="bg-brand-purple dark:bg-purple-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
              <div className="text-xs text-gray-400 mt-1 text-right">4.5% / 10.0%</div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
            <h4 className="font-bold text-brand-dark dark:text-white mb-4">Recent Activity</h4>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex justify-between items-center py-3 border-b border-gray-50 dark:border-white/5 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-500/10 flex items-center justify-center text-green-600 dark:text-green-400 text-xs font-bold">B</div>
                    <div>
                      <div className="font-medium text-brand-dark dark:text-white">Buy BTC/USDT</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">2026-03-09 10:24 AM</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-brand-dark dark:text-white">0.015 BTC</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">@ $65,000</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- Helper Components ---

function ProductCard({ title, description, icon: Icon, onClick, color }: any) {
  return (
    <div 
      onClick={onClick}
      className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-md transition-all cursor-pointer group"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-2 group-hover:text-brand-purple dark:group-hover:text-purple-400 transition-colors">{title}</h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm">{description}</p>
      <div className="mt-4 flex items-center text-sm font-medium text-gray-400 dark:text-gray-500 group-hover:text-brand-purple dark:group-hover:text-purple-400 transition-colors">
        Explore <ChevronRight className="w-4 h-4 ml-1" />
      </div>
    </div>
  );
}

function StrategyCard({ title, tagline, target, risk, desc, onSelect, recommended, icon }: any) {
  return (
    <div className={`bg-white dark:bg-gray-900 p-8 rounded-3xl border ${recommended ? 'border-brand-purple dark:border-purple-500 shadow-xl relative' : 'border-gray-100 dark:border-white/5 shadow-sm'} flex flex-col transition-all hover:scale-[1.02]`}>
      {recommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-purple dark:bg-purple-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
          Recommended
        </div>
      )}
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="text-3xl mb-4">{icon}</div>
          <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-1">{title}</h3>
          <p className="text-xs font-medium text-brand-purple dark:text-purple-400 uppercase tracking-widest">{tagline}</p>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Target</div>
          <div className="text-lg font-bold text-brand-dark dark:text-white">{target}</div>
        </div>
      </div>
      
      <p className="text-gray-500 dark:text-gray-400 mb-8 flex-grow leading-relaxed">{desc}</p>
      
      <div className="flex justify-between items-center text-sm mb-8 py-4 border-y border-gray-50 dark:border-white/5">
        <span className="text-gray-500 dark:text-gray-400">Risk Profile</span>
        <span className={`font-bold ${risk.includes('High') ? 'text-red-500' : 'text-green-500'}`}>{risk}</span>
      </div>

      <button 
        onClick={onSelect}
        className={`w-full py-4 font-bold rounded-xl transition-all ${
          recommended 
            ? 'bg-brand-purple dark:bg-purple-500 text-white hover:bg-purple-700 dark:hover:bg-purple-600 shadow-lg shadow-brand-purple/20' 
            : 'bg-gray-50 dark:bg-white/5 text-brand-dark dark:text-white hover:bg-gray-100 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10'
        }`}
      >
        Select {title}
      </button>
    </div>
  );
}
