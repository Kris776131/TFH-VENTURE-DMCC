import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useParams } from "react-router-dom";
import {
  Info,
  Handshake,
  Newspaper,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
} from "lucide-react";

const TABS = [
  { id: "about", label: "About Us", icon: Info },
  { id: "partners", label: "Partnerships", icon: Handshake },
  { id: "news", label: "News & Insights", icon: Newspaper },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function Company() {
  const { tabId } = useParams();
  const initialTab = TABS.find(t => t.id === tabId)?.id || TABS[0].id;

  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    if (tabId && TABS.find(t => t.id === tabId)) {
      setActiveTab(tabId);
    }
  }, [tabId]);

  return (
    <div className="min-h-screen bg-white">
      {/* Dark Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 bg-[#1c1917] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80"
            alt="Dubai Skyline"
            className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1c1917] via-[#1c1917]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
          >
            Pioneering the Future of <br />
            <span className="text-stone-400">Digital Finance.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-stone-300 max-w-2xl mx-auto"
          >
            Headquartered in Dubai, TFH Venture DMCC is a leading proprietary
            trading firm and digital asset advisory.
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100 min-h-[500px]"
            >
                  {activeTab === "about" && (
                    <div className="space-y-8">
                      <h2 className="text-3xl font-bold text-brand-dark mb-6">
                        About Us
                      </h2>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        TFH Venture DMCC is a premier digital asset firm
                        operating at the intersection of traditional finance and
                        blockchain technology. Established in the Dubai Multi
                        Commodities Centre (DMCC), we leverage our strategic
                        location and regulatory compliance to serve a global
                        clientele.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-gray-200">
                        <div>
                          <div className="text-4xl font-bold text-stone-800 mb-2">
                            2020
                          </div>
                          <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">
                            Founded
                          </div>
                        </div>
                        <div>
                          <div className="text-4xl font-bold text-stone-800 mb-2">
                            Dubai
                          </div>
                          <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">
                            Headquarters
                          </div>
                        </div>
                        <div>
                          <div className="text-4xl font-bold text-stone-800 mb-2">
                            DMCC
                          </div>
                          <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">
                            Regulated
                          </div>
                        </div>
                      </div>

                      <div className="pt-8 mt-8 border-t border-gray-200">
                        <h3 className="text-2xl font-bold text-brand-dark mb-4">Join Our Team</h3>
                        <p className="text-gray-600 mb-6">
                          We are always looking for exceptional talent to join our mission of bridging traditional finance and digital assets.
                        </p>
                        <Link to="/company/careers" className="inline-flex items-center gap-2 px-6 py-3 bg-stone-800 text-white font-bold rounded-xl hover:bg-stone-700 transition-colors">
                          View Open Positions <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  )}

                  {activeTab === "partners" && (
                    <div className="space-y-8">
                      <h2 className="text-3xl font-bold text-brand-dark mb-6">
                        Strategic Partnerships
                      </h2>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        We collaborate with industry leaders to provide our
                        clients with unparalleled security, liquidity, and yield
                        generation capabilities.
                      </p>

                      <div className="bg-white p-8 rounded-2xl border border-gray-100 flex flex-col md:flex-row items-center gap-8 mt-8">
                        <img
                          src="https://nexo.com/media/nexo-logo-dark.svg"
                          alt="Nexo"
                          className="h-12 opacity-80"
                        />
                        <div>
                          <h4 className="font-bold text-brand-dark text-xl mb-2">
                            Nexo
                          </h4>
                          <p className="text-gray-500">
                            Our primary infrastructure partner for secure asset
                            custody, instant credit lines, and high-yield
                            savings products.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "news" && (
                    <div className="space-y-8">
                      <h2 className="text-3xl font-bold text-brand-dark mb-6">
                        News & Insights
                      </h2>
                      <p className="text-gray-600 text-lg leading-relaxed mb-8">
                        Stay updated with our latest market analyses, company
                        announcements, and industry perspectives.
                      </p>

                      <div className="space-y-4">
                        {[
                          {
                            date: "Oct 15, 2023",
                            title: "Q3 Digital Asset Market Report",
                            category: "Research",
                          },
                          {
                            date: "Sep 02, 2023",
                            title: "TFH Venture Expands OTC Desk Operations",
                            category: "Company News",
                          },
                          {
                            date: "Aug 18, 2023",
                            title:
                              "Navigating Regulatory Frameworks in the UAE",
                            category: "Insights",
                          },
                        ].map((post, idx) => (
                          <div
                            key={idx}
                            className="bg-white p-6 rounded-2xl border border-gray-100 group cursor-pointer hover:border-stone-400 transition-colors"
                          >
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                                {post.category}
                              </span>
                              <span className="text-sm text-gray-400">
                                {post.date}
                              </span>
                            </div>
                            <h4 className="font-bold text-brand-dark text-xl group-hover:text-stone-600 transition-colors">
                              {post.title}
                            </h4>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "contact" && (
                    <div className="space-y-8">
                      <h2 className="text-3xl font-bold text-brand-dark mb-6">
                        Contact Us
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center shrink-0">
                              <MapPin className="w-5 h-5 text-stone-600" />
                            </div>
                            <div>
                              <h4 className="font-bold text-brand-dark mb-1">
                                Headquarters
                              </h4>
                              <p className="text-gray-500">
                                Unit No: XXXX
                                <br />
                                DMCC Business Centre
                                <br />
                                Level No 1, Jewellery & Gemplex 3<br />
                                Dubai, United Arab Emirates
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center shrink-0">
                              <Mail className="w-5 h-5 text-stone-600" />
                            </div>
                            <div>
                              <h4 className="font-bold text-brand-dark mb-1">
                                Email
                              </h4>
                              <a
                                href="mailto:info@tfhventure.com"
                                className="text-gray-500 hover:text-stone-800 transition-colors"
                              >
                                info@tfhventure.com
                              </a>
                            </div>
                          </div>
                        </div>

                        <form
                          className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4"
                          onSubmit={(e) => e.preventDefault()}
                        >
                          <h4 className="font-bold text-brand-dark mb-4">
                            Send a Message
                          </h4>
                          <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-stone-400 focus:border-stone-400 outline-none transition-all"
                          />
                          <input
                            type="email"
                            placeholder="Your Email"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-stone-400 focus:border-stone-400 outline-none transition-all"
                          />
                          <textarea
                            placeholder="Message"
                            rows={4}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-stone-400 focus:border-stone-400 outline-none transition-all resize-none"
                          ></textarea>
                          <button className="w-full py-3 bg-stone-800 text-white font-bold rounded-xl hover:bg-stone-700 transition-colors">
                            Send Message
                          </button>
                        </form>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
