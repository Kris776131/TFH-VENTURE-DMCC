import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Zap, Coins, CreditCard } from "lucide-react";
import { useOutletContext } from "react-router-dom";
import { MouseEvent } from "react";
import { useAppContext } from "../context/AppContext";

export default function Borrow() {
  const { requireAuth } = useOutletContext<{ requireAuth: () => void }>();
  const { user } = useAppContext();

  const handleExternalLink = (e: MouseEvent, url: string) => {
    if (!user) {
      e.preventDefault();
      requireAuth();
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-48 bg-brand-dark overflow-hidden">
        {/* Atmospheric Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-purple/20 rounded-full blur-[120px] mix-blend-screen"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LCAyNTUsLCAyNTUsIDAuMDUpIi8+PC9zdmc+')] opacity-30"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-blue-400 text-sm font-medium mb-8 border border-white/10 backdrop-blur-sm"
            >
              <Zap className="w-4 h-4 fill-current" />
              Instant Crypto Credit Lines
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1]"
            >
              Unlock Liquidity <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-brand-purple">
                Without Selling.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-400 mb-12 leading-relaxed"
            >
              Borrow cash or stablecoins instantly using your digital assets as collateral. 
              Powered by Nexo's industry-leading infrastructure.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <a 
                href="https://nexo.com/borrow" 
                onClick={(e) => handleExternalLink(e, "https://nexo.com/borrow")}
                className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-500 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(37,99,235,0.3)] flex items-center gap-2"
              >
                Go to Nexo Borrow <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Nexo Product Highlights */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <img 
              src="https://nexo.com/media/nexo-logo-dark.svg" 
              alt="Nexo" 
              className="h-10 mx-auto mb-6 opacity-60 grayscale"
            />
            <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-4">
              Why Borrow with Nexo?
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Experience the most flexible and secure crypto-backed credit lines in the industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Instant Approval",
                desc: "No credit checks, no paperwork. Get your credit line approved in seconds.",
                color: "text-yellow-500",
                bg: "bg-yellow-50"
              },
              {
                icon: Coins,
                title: "0% APR Available",
                desc: "Borrow at 0% APR if your Loan-to-Value (LTV) ratio is below 20%.",
                color: "text-green-500",
                bg: "bg-green-50"
              },
              {
                icon: CreditCard,
                title: "Flexible Repayment",
                desc: "No minimum monthly payments. Repay your balance partially or fully at any time.",
                color: "text-blue-500",
                bg: "bg-blue-50"
              }
            ].map((item, idx) => (
              <div key={idx} className="p-8 rounded-3xl border border-gray-100 bg-white hover:shadow-xl transition-shadow">
                <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mb-6`}>
                  <item.icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-brand-dark mb-4">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-8">
                Institutional-Grade <br /> Security
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-dark mb-2">Regulated & Insured</h4>
                    <p className="text-gray-500">Nexo is a regulated institution with $775M in insurance coverage through partners like BitGo and Ledger Vault.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <Zap className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-dark mb-2">Real-Time Audit</h4>
                    <p className="text-gray-500">Industry-first real-time attestation of Nexo's custodial assets, ensuring 100% reserve backing.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-brand-dark flex items-center justify-center p-12">
                <img 
                  src="https://nexo.com/media/nexo-logo-white.svg" 
                  alt="Nexo" 
                  className="w-full max-w-[200px] opacity-80"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-6">
            Ready to get instant liquidity?
          </h2>
          <p className="text-gray-500 mb-10 text-lg leading-relaxed">
            Join over 6 million users who trust Nexo for their digital asset needs. 
            Sign up today and get your credit line approved instantly.
          </p>
          <a 
            href="https://nexo.com/borrow" 
            onClick={(e) => handleExternalLink(e, "https://nexo.com/borrow")}
            className="inline-flex items-center gap-2 px-10 py-5 bg-brand-dark text-white font-bold rounded-full hover:bg-brand-rose transition-all hover:scale-105"
          >
            Visit Nexo.com <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </div>
  );
}
