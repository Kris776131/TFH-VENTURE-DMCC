import { useState } from "react";
import { motion } from "motion/react";
import {
  Key,
  Lock,
  Mail,
  Terminal,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function AIQuantLogin() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-24 px-6">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100"
        >
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-brand-dark mb-2">
              {isLogin ? "Client Portal Sign In" : "Request API Access"}
            </h1>
            <p className="text-gray-500">
              {isLogin
                ? "Access your AI-Quant dashboard and API credentials."
                : "Apply for institutional access to our quantitative models."}
            </p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">
                Work Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  className="block w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-purple focus:border-brand-purple outline-none transition-all"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            {isLogin && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-gray-700">
                    Password
                  </label>
                  <a
                    href="#"
                    className="text-sm text-brand-purple font-medium hover:underline"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="password"
                    className="block w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-purple focus:border-brand-purple outline-none transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            )}

            {!isLogin && (
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Company Name
                </label>
                <input
                  type="text"
                  className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-purple focus:border-brand-purple outline-none transition-all"
                  placeholder="Institution Ltd."
                />
              </div>
            )}

            <button className="w-full py-4 bg-brand-purple text-white font-bold rounded-xl hover:bg-purple-600 transition-colors shadow-lg shadow-brand-purple/20">
              {isLogin ? "Sign In" : "Submit Request"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-gray-500 font-medium hover:text-brand-dark transition-colors"
            >
              {isLogin
                ? "Don't have an account? Request access"
                : "Already have access? Sign in"}
            </button>
          </div>
        </motion.div>

        {/* Right Side - API Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-brand-purple text-sm font-bold mb-6">
              <Terminal className="w-4 h-4" />
              Developer API
            </div>
            <h2 className="text-4xl font-bold text-brand-dark mb-6">
              Programmatic Access
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Integrate our quantitative signals and portfolio data directly
              into your institutional infrastructure via our secure REST and
              WebSocket APIs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex gap-4">
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center shrink-0">
                <Key className="w-6 h-6 text-brand-purple" />
              </div>
              <div>
                <h3 className="font-bold text-brand-dark mb-1">
                  API Key Management
                </h3>
                <p className="text-gray-500 text-sm">
                  Generate, rotate, and revoke API keys with granular permission
                  controls.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex gap-4">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-brand-dark mb-1">
                  IP Whitelisting
                </h3>
                <p className="text-gray-500 text-sm">
                  Restrict API access to your corporate network for enhanced
                  security.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-brand-purple font-bold hover:text-purple-700 transition-colors group"
            >
              View API Documentation{" "}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
