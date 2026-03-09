import { motion, AnimatePresence } from "motion/react";
import { Mail, MessageCircle, X, Phone } from "lucide-react";

interface ContactPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactPopup({ isOpen, onClose }: ContactPopupProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold text-brand-dark">
                Contact Advisory Team
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="space-y-4">
                <a
                  href="mailto:advisory@tfhventure.com"
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 border border-gray-100 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">
                      General Inquiries
                    </div>
                    <div className="font-medium text-brand-dark">
                      advisory@tfhventure.com
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:otc@tfhventure.com"
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 border border-gray-100 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">
                      OTC Desk
                    </div>
                    <div className="font-medium text-brand-dark">
                      otc@tfhventure.com
                    </div>
                  </div>
                </a>

                <a
                  href="https://t.me/tfhventure"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 border border-gray-100 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#229ED9]/10 flex items-center justify-center text-[#229ED9] group-hover:bg-[#229ED9] group-hover:text-white transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">
                      Telegram
                    </div>
                    <div className="font-medium text-brand-dark">
                      @tfhventure
                    </div>
                  </div>
                </a>

                <a
                  href="https://wa.me/971000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 border border-gray-100 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">
                      WhatsApp
                    </div>
                    <div className="font-medium text-brand-dark">
                      +971 XX XXX XXXX
                    </div>
                  </div>
                </a>
              </div>

              <a
                href="mailto:advisory@tfhventure.com"
                className="w-full block text-center py-3 px-4 bg-brand-green text-white rounded-xl font-medium hover:bg-brand-green/90 transition-colors"
              >
                Send Email
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
