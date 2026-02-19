"use client";

import { motion } from "framer-motion";

const equipment = [
  {
    name: "RTK GPS Systems",
    model: "Trimble R12i",
    accuracy: "±0.01 ft horizontal / ±0.02 ft vertical",
    description: "Network RTK corrections via CORS for real-time centimeter accuracy across large project areas without base stations.",
    specs: ["Multi-constellation GNSS", "Tilt compensation", "IMU-based positioning", "CloudWorx integration"],
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <circle cx="40" cy="40" r="35" stroke="#F97316" strokeWidth="1.5" strokeDasharray="4 2"/>
        <circle cx="40" cy="40" r="22" stroke="#F97316" strokeWidth="1.5"/>
        <circle cx="40" cy="40" r="6" fill="#F97316"/>
        <line x1="40" y1="5" x2="40" y2="18" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/>
        <line x1="40" y1="62" x2="40" y2="75" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/>
        <line x1="5" y1="40" x2="18" y2="40" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/>
        <line x1="62" y1="40" x2="75" y2="40" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/>
        <path d="M25 20 Q40 10 55 20" stroke="#F97316" strokeWidth="1.5" fill="none"/>
        <path d="M18 26 Q40 12 62 26" stroke="#F97316" strokeWidth="1.5" fill="none" opacity="0.5"/>
      </svg>
    ),
  },
  {
    name: "Total Stations",
    model: "Leica TS16",
    accuracy: "±1&quot; angular / ±1mm + 1.5ppm EDM",
    description: "Robotic total stations with ATR technology for one-person operation. Ideal for construction layout and precise control networks.",
    specs: ["360° prism tracking", "Robotic operation", "Onboard processing", "USB data transfer"],
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <rect x="25" y="30" width="30" height="22" rx="3" stroke="#F97316" strokeWidth="1.5"/>
        <circle cx="40" cy="41" r="8" stroke="#F97316" strokeWidth="1.5"/>
        <circle cx="40" cy="41" r="3" fill="#F97316"/>
        <line x1="40" y1="20" x2="40" y2="30" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/>
        <line x1="30" y1="25" x2="40" y2="20" stroke="#F97316" strokeWidth="1.5"/>
        <line x1="50" y1="25" x2="40" y2="20" stroke="#F97316" strokeWidth="1.5"/>
        <line x1="40" y1="52" x2="40" y2="65" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/>
        <line x1="25" y1="65" x2="55" y2="65" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/>
        <line x1="25" y1="65" x2="18" y2="75" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/>
        <line x1="40" y1="65" x2="40" y2="75" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/>
        <line x1="55" y1="65" x2="62" y2="75" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Survey Drones",
    model: "DJI Matrice 300 RTK",
    accuracy: "±1.5 cm horizontal / ±2 cm vertical",
    description: "Professional mapping drone with integrated RTK for large-scale topographic surveys, orthophoto creation, and 3D modeling.",
    specs: ["55-min flight time", "3D LiDAR payload", "Orthomosaic mapping", "Point cloud generation"],
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <circle cx="40" cy="40" r="5" fill="#F97316"/>
        <line x1="40" y1="40" x2="18" y2="18" stroke="#F97316" strokeWidth="1.5"/>
        <line x1="40" y1="40" x2="62" y2="18" stroke="#F97316" strokeWidth="1.5"/>
        <line x1="40" y1="40" x2="18" y2="62" stroke="#F97316" strokeWidth="1.5"/>
        <line x1="40" y1="40" x2="62" y2="62" stroke="#F97316" strokeWidth="1.5"/>
        <circle cx="18" cy="18" r="10" stroke="#F97316" strokeWidth="1.5"/>
        <circle cx="62" cy="18" r="10" stroke="#F97316" strokeWidth="1.5"/>
        <circle cx="18" cy="62" r="10" stroke="#F97316" strokeWidth="1.5"/>
        <circle cx="62" cy="62" r="10" stroke="#F97316" strokeWidth="1.5"/>
        <ellipse cx="18" cy="18" rx="8" ry="3" fill="#F97316" opacity="0.4" transform="rotate(-30 18 18)"/>
        <ellipse cx="62" cy="18" rx="8" ry="3" fill="#F97316" opacity="0.4" transform="rotate(30 62 18)"/>
        <ellipse cx="18" cy="62" rx="8" ry="3" fill="#F97316" opacity="0.4" transform="rotate(30 18 62)"/>
        <ellipse cx="62" cy="62" rx="8" ry="3" fill="#F97316" opacity="0.4" transform="rotate(-30 62 62)"/>
        <rect x="35" y="44" width="10" height="7" rx="1.5" stroke="#F97316" strokeWidth="1.5"/>
      </svg>
    ),
  },
];

export default function Equipment() {
  return (
    <section id="equipment" className="py-24 bg-[#1E293B]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-[#F97316]/15 text-[#F97316] text-sm font-semibold px-4 py-2 rounded-full font-inter mb-4">
            Our Technology
          </span>
          <h2 className="font-plex text-4xl md:text-5xl font-bold text-white mb-4">
            Survey-Grade Equipment
          </h2>
          <p className="font-inter text-gray-400 text-lg max-w-2xl mx-auto">
            We invest in the latest technology so your projects benefit from
            maximum accuracy and efficiency.
          </p>
        </motion.div>

        {/* Equipment cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {equipment.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-[#0f1923] border border-gray-700 rounded-2xl p-8 hover:border-[#F97316]/50 transition-all group"
            >
              {/* SVG Illustration */}
              <div className="w-28 h-28 mx-auto mb-6">
                {item.icon}
              </div>

              <div className="text-center mb-6">
                <h3 className="font-plex text-xl font-bold text-white mb-1">{item.name}</h3>
                <span className="inline-block bg-[#F97316]/15 text-[#F97316] text-xs font-mono px-3 py-1 rounded-full">
                  {item.model}
                </span>
              </div>

              <div className="bg-[#1E293B]/60 rounded-xl p-4 mb-5">
                <div className="text-xs text-gray-500 font-inter mb-1 uppercase tracking-wider">Accuracy</div>
                <div className="text-[#F97316] font-mono text-sm font-medium" dangerouslySetInnerHTML={{ __html: item.accuracy }} />
              </div>

              <p className="font-inter text-gray-400 text-sm leading-relaxed mb-5">
                {item.description}
              </p>

              <ul className="space-y-2">
                {item.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2 text-gray-400 text-sm font-inter">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                    {spec}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-gradient-to-r from-[#F97316] to-orange-600 rounded-2xl p-8 text-center"
        >
          <h3 className="font-plex text-2xl font-bold text-white mb-2">
            All deliverables in AutoCAD, GIS & PDF formats
          </h3>
          <p className="font-inter text-orange-100 mb-0">
            Compatible with all major engineering and design software platforms
          </p>
        </motion.div>
      </div>
    </section>
  );
}
