import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Wallet, ShieldCheck, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function EarnStart() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Start Earning <span className="text-[#00FFC2]">Today</span>
          </h1>
          <p className="text-xl text-gray-400">
            Connect your wallet or create an account to unlock institutional yields.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[32px] hover:bg-white/10 transition-colors group cursor-pointer"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#00FFC2]/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Wallet className="w-8 h-8 text-[#00FFC2]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Connect Web3 Wallet</h2>
            <p className="text-gray-400 mb-8">
              Connect your MetaMask, WalletConnect, or Coinbase Wallet to start earning immediately from your own custody.
            </p>
            <Link to="/dashboard" className="inline-flex items-center gap-2 text-[#00FFC2] font-bold group-hover:gap-4 transition-all">
              Connect Wallet <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[32px] hover:bg-white/10 transition-colors group cursor-pointer"
          >
            <div className="w-16 h-16 rounded-2xl bg-brand-rose/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-8 h-8 text-brand-rose" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Create TFH Account</h2>
            <p className="text-gray-400 mb-8">
              Sign up for a fully managed institutional account with bank-grade security and dedicated support.
            </p>
            <Link to="/auth" className="inline-flex items-center gap-2 text-brand-rose font-bold group-hover:gap-4 transition-all">
              Create Account <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 p-8 bg-gradient-to-r from-[#00FFC2]/10 to-brand-purple/10 border border-white/10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#00FFC2]" /> Fast-Track Onboarding
            </h3>
            <p className="text-gray-400">Institutions and HNWIs can skip the queue.</p>
          </div>
          <Link to="/advisory" className="px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors whitespace-nowrap">
            Contact Advisory
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
