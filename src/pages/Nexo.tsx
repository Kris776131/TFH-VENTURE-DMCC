import { motion } from "motion/react";
import { Shield, CheckCircle2, Award, ArrowRight, Globe } from "lucide-react";

export default function Nexo() {
  return (
    <div className="min-h-screen bg-white">
      {/* Dark Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 bg-[#0a1930] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            {/* Placeholder for Nexo Logo */}
            <div className="text-4xl font-bold text-white tracking-widest">
              NEXO
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
          >
            The Premier Digital Assets Institution
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-blue-200 max-w-2xl mx-auto"
          >
            TFH Venture DMCC partners with Nexo to provide industry-leading
            security, regulatory compliance, and yield generation.
          </motion.p>
        </div>
      </section>

      {/* What Nexo Offers */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-4">
              What Nexo Offers
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              A comprehensive 360-degree crypto ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Earn",
                desc: "Industry-leading yields on crypto and fiatx with daily payouts.",
              },
              {
                title: "Credit",
                desc: "Instant crypto-backed credit lines with rates starting from 0%.",
              },
              {
                title: "Exchange",
                desc: "Swap between 500+ market pairs with zero price slippage.",
              },
              {
                title: "Card",
                desc: "Spend without selling your crypto and earn up to 2% back.",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-2xl font-bold text-brand-dark mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section className="py-24 bg-[#0a1930] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Trust & Security
              </h2>
              <p className="text-blue-200 text-lg mb-8 leading-relaxed">
                Security is our top priority. Nexo's robust infrastructure
                ensures your assets are protected at all times through
                multi-layered security protocols and top-tier insurance.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: Globe,
                    title: "Regulated",
                    desc: "Licensed and regulated in multiple jurisdictions globally.",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Audited",
                    desc: "Real-time proof of reserves audited by independent third parties.",
                  },
                  {
                    icon: Shield,
                    title: "Insured",
                    desc: "Top-tier insurance on custodial assets via Ledger Vault and Bakkt.",
                  },
                  {
                    icon: Award,
                    title: "Track Record",
                    desc: "Zero security breaches since inception in 2018.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-900/50 flex items-center justify-center shrink-0 border border-blue-800">
                      <item.icon className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                      <p className="text-blue-200/70">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-900/30 p-8 rounded-3xl border border-blue-800/50 text-center backdrop-blur-sm">
                <div className="text-4xl font-bold text-blue-400 mb-2">7M+</div>
                <div className="text-blue-200 text-sm">Users Worldwide</div>
              </div>
              <div className="bg-blue-900/30 p-8 rounded-3xl border border-blue-800/50 text-center backdrop-blur-sm mt-8">
                <div className="text-4xl font-bold text-blue-400 mb-2">
                  $130B+
                </div>
                <div className="text-blue-200 text-sm">
                  Processed in 5 Years
                </div>
              </div>
              <div className="bg-blue-900/30 p-8 rounded-3xl border border-blue-800/50 text-center backdrop-blur-sm -mt-8">
                <div className="text-4xl font-bold text-blue-400 mb-2">
                  200+
                </div>
                <div className="text-blue-200 text-sm">
                  Jurisdictions Supported
                </div>
              </div>
              <div className="bg-blue-900/30 p-8 rounded-3xl border border-blue-800/50 text-center backdrop-blur-sm">
                <div className="text-4xl font-bold text-blue-400 mb-2">60+</div>
                <div className="text-blue-200 text-sm">
                  Supported Cryptocurrencies
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-50 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-8">
            Experience the Nexo Platform
          </h2>
          <a
            href="https://nexo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#0a1930] text-white font-bold rounded-full hover:bg-blue-900 transition-colors"
          >
            Visit Nexo.com <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </div>
  );
}
