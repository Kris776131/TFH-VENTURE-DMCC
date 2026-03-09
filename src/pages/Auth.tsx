import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Lock, KeyRound, ArrowRight, CheckCircle2 } from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState<"credentials" | "verification">("credentials");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { login } = useAppContext();

  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      login(email);
      navigate("/dashboard");
    } else {
      setStep("verification");
    }
  };

  const handleVerificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-24 px-6 transition-colors">
      <div className="max-w-md w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100"
        >
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-brand-dark mb-2">
              {step === "verification"
                ? "Verify Email"
                : isLogin
                ? "Welcome Back"
                : "Create Account"}
            </h1>
            <p className="text-gray-500">
              {step === "verification"
                ? "We've sent a verification code to your email."
                : isLogin
                ? "Sign in to access your dashboard."
                : "Sign up to start managing your digital assets."}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {step === "credentials" ? (
              <motion.form
                key="credentials"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
                onSubmit={handleCredentialsSubmit}
              >
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Email</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-dark outline-none transition-all"
                      placeholder="name@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-bold text-gray-700">Password</label>
                    {isLogin && (
                      <a href="#" className="text-sm text-brand-dark font-medium hover:underline">
                        Forgot password?
                      </a>
                    )}
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="password"
                      required
                      className="block w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-dark outline-none transition-all"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-brand-dark text-white font-bold rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                >
                  {isLogin ? "Sign In" : "Continue"}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="verification"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
                onSubmit={handleVerificationSubmit}
              >
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Verification Code</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <KeyRound className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      required
                      className="block w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-dark outline-none transition-all text-center tracking-widest text-lg font-mono"
                      placeholder="000000"
                      maxLength={6}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-brand-dark text-white font-bold rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                >
                  Verify & Complete Signup
                  <CheckCircle2 className="w-5 h-5" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {step === "credentials" && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-gray-500 font-medium hover:text-brand-dark transition-colors"
              >
                {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
