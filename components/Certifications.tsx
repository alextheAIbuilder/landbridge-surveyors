"use client";

import { motion } from "framer-motion";

const certs = [
  { name: "NSPS Member", desc: "National Society of Professional Surveyors" },
  { name: "ACSM Certified", desc: "American Congress on Surveying & Mapping" },
  { name: "FAA Part 107", desc: "Licensed Commercial Drone Operator" },
  { name: "FEMA Certified", desc: "Flood Elevation Certificate Provider" },
  { name: "ALTA Compliant", desc: "2021 Minimum Standard Detail Requirements" },
  { name: "ESRI Partner", desc: "Authorized ArcGIS Solutions Provider" },
];

export default function Certifications() {
  return (
    <section className="bg-[#1E293B] border-y border-gray-700 py-14">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="font-inter text-gray-400 text-sm uppercase tracking-widest">
            Certifications & Memberships
          </span>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {certs.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="flex flex-col items-center text-center p-4 border border-gray-700 rounded-xl hover:border-[#F97316]/50 transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-[#F97316]/10 flex items-center justify-center mb-3 group-hover:bg-[#F97316]/20 transition-colors">
                <svg className="w-5 h-5 text-[#F97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div className="font-plex font-bold text-white text-sm mb-1">{cert.name}</div>
              <div className="font-inter text-gray-500 text-xs">{cert.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
