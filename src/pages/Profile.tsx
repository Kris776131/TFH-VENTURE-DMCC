import React from "react";
import { motion } from "motion/react";
import { User, Mail, Shield, Bell, Settings, LogOut } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, logout } = useAppContext();
  const navigate = useNavigate();

  if (!user) {
    navigate("/auth");
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-brand-dark pt-24 sm:pt-32 pb-12 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden"
        >
          {/* Profile Header */}
          <div className="bg-brand-dark p-8 sm:p-12 text-white relative">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <User className="w-10 h-10 sm:w-12 sm:h-12" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold mb-2">My Profile</h1>
                <p className="text-white/60 font-mono text-sm sm:text-base">{user.uid}</p>
              </div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="p-6 sm:p-12 space-y-8 sm:space-y-12">
            {/* Account Info */}
            <section>
              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Account Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5">
                  <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400 mb-2">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm font-medium">Email Address</span>
                  </div>
                  <div className="text-brand-dark dark:text-white font-bold">{user.email}</div>
                </div>
                <div className="p-6 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5">
                  <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400 mb-2">
                    <Shield className="w-4 h-4" />
                    <span className="text-sm font-medium">Account Status</span>
                  </div>
                  <div className="text-green-500 font-bold">Verified</div>
                </div>
              </div>
            </section>

            {/* Settings */}
            <section>
              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Preferences</h2>
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-6 bg-white dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-50 dark:bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <Bell className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-brand-dark dark:text-white">Notifications</div>
                      <div className="text-sm text-gray-500">Manage your email and push alerts</div>
                    </div>
                  </div>
                  <Settings className="w-5 h-5 text-gray-300" />
                </button>

                <button className="w-full flex items-center justify-between p-6 bg-white dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-purple-50 dark:bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-600 dark:text-purple-400">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-brand-dark dark:text-white">Security</div>
                      <div className="text-sm text-gray-500">2FA, Password, and API Keys</div>
                    </div>
                  </div>
                  <Settings className="w-5 h-5 text-gray-300" />
                </button>
              </div>
            </section>

            {/* Actions */}
            <div className="pt-8 border-t border-gray-100 dark:border-white/5">
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 text-red-500 font-bold hover:text-red-600 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
