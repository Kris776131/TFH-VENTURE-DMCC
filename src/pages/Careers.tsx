import { motion } from "motion/react";
import { Briefcase, MapPin, ArrowRight } from "lucide-react";

const JOBS = [
  { title: "Senior Quantitative Researcher", dept: "Trading", location: "New York / Remote", type: "Full-time" },
  { title: "Rust Core Developer", dept: "Engineering", location: "London / Remote", type: "Full-time" },
  { title: "Institutional Sales Director", dept: "Business Development", location: "Singapore", type: "Full-time" },
  { title: "DeFi Smart Contract Auditor", dept: "Security", location: "Remote", type: "Contract" },
];

export default function Careers() {
  return (
    <div className="min-h-screen bg-stone-50 pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-dark/5 text-brand-dark text-sm font-medium mb-6 border border-brand-dark/10"
          >
            <Briefcase className="w-4 h-4" />
            Join the Team
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-brand-dark mb-6 tracking-tight"
          >
            Build the Future of <span className="text-brand-rose">Finance</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-500 max-w-2xl mx-auto"
          >
            We are always looking for exceptional talent to join our mission of bridging traditional finance and digital assets.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-4"
        >
          {JOBS.map((job, idx) => (
            <div key={idx} className="bg-white border border-gray-100 p-6 rounded-2xl hover:shadow-lg transition-shadow group cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-brand-dark mb-2 group-hover:text-brand-rose transition-colors">{job.title}</h3>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <span className="bg-gray-100 px-3 py-1 rounded-full">{job.dept}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                  <span>{job.type}</span>
                </div>
              </div>
              <button className="hidden md:flex items-center gap-2 text-brand-dark font-bold group-hover:gap-4 transition-all">
                Apply Now <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-4">Don't see a perfect fit?</p>
          <a href="mailto:careers@tfhventure.com" className="text-brand-rose font-bold hover:underline">
            Send us your resume anyway
          </a>
        </div>
      </div>
    </div>
  );
}
