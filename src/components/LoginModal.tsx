import { motion, AnimatePresence } from "motion/react";
import { X, Lock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-rose/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-purple/5 rounded-full blur-3xl -ml-16 -mb-16"></div>

            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-gray-400 hover:text-brand-dark transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center">
              <div className="w-20 h-20 bg-brand-rose/10 rounded-3xl flex items-center justify-center mx-auto mb-8">
                <Lock className="w-10 h-10 text-brand-rose" />
              </div>
              <h2 className="text-3xl font-bold text-brand-dark mb-4">
                Login Required
              </h2>
              <p className="text-gray-500 mb-10 leading-relaxed">
                To access this feature and manage your digital assets, please sign in to your account.
              </p>

              <div className="space-y-4">
                <Link
                  to="/auth"
                  onClick={onClose}
                  className="block w-full py-4 bg-brand-dark text-white font-bold rounded-2xl hover:bg-brand-dark/90 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  Sign In / Sign Up <ArrowRight className="w-5 h-5" />
                </Link>
                <button
                  onClick={onClose}
                  className="block w-full py-4 bg-gray-50 text-gray-500 font-bold rounded-2xl hover:bg-gray-100 transition-all"
                >
                  Maybe Later
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
