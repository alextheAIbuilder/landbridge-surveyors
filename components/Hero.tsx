"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#1E293B]">
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#F97316" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Drone survey visual */}
      <div className="absolute inset-0">
        {/* Sky gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E293B] via-[#243447] to-[#0f1923]" />
        {/* Simulated terrain lines */}
        <svg className="absolute bottom-0 left-0 right-0 opacity-20" viewBox="0 0 1440 400" preserveAspectRatio="none">
          <path d="M0,300 C200,200 400,350 600,250 C800,150 1000,300 1200,200 C1350,130 1400,180 1440,150 L1440,400 L0,400Z" fill="#F97316" opacity="0.3"/>
          <path d="M0,350 C300,280 500,380 700,300 C900,220 1100,340 1300,270 C1380,240 1420,280 1440,260 L1440,400 L0,400Z" fill="#F97316" opacity="0.15"/>
        </svg>
        {/* Drone icon large */}
        <div className="absolute top-20 right-10 md:right-32 opacity-15">
          <svg viewBox="0 0 200 200" className="w-64 h-64 md:w-96 md:h-96" fill="none">
            <circle cx="100" cy="100" r="8" fill="#F97316"/>
            <line x1="100" y1="100" x2="40" y2="40" stroke="#F97316" strokeWidth="2"/>
            <line x1="100" y1="100" x2="160" y2="40" stroke="#F97316" strokeWidth="2"/>
            <line x1="100" y1="100" x2="40" y2="160" stroke="#F97316" strokeWidth="2"/>
            <line x1="100" y1="100" x2="160" y2="160" stroke="#F97316" strokeWidth="2"/>
            <circle cx="40" cy="40" r="18" stroke="#F97316" strokeWidth="2"/>
            <circle cx="160" cy="40" r="18" stroke="#F97316" strokeWidth="2"/>
            <circle cx="40" cy="160" r="18" stroke="#F97316" strokeWidth="2"/>
            <circle cx="160" cy="160" r="18" stroke="#F97316" strokeWidth="2"/>
            {/* Propellers */}
            <ellipse cx="40" cy="40" rx="14" ry="4" fill="#F97316" opacity="0.6" transform="rotate(-30 40 40)"/>
            <ellipse cx="160" cy="40" rx="14" ry="4" fill="#F97316" opacity="0.6" transform="rotate(30 160 40)"/>
            <ellipse cx="40" cy="160" rx="14" ry="4" fill="#F97316" opacity="0.6" transform="rotate(30 40 160)"/>
            <ellipse cx="160" cy="160" rx="14" ry="4" fill="#F97316" opacity="0.6" transform="rotate(-30 160 160)"/>
            {/* Camera */}
            <rect x="90" y="108" width="20" height="14" rx="2" stroke="#F97316" strokeWidth="1.5"/>
            <circle cx="100" cy="115" r="4" stroke="#F97316" strokeWidth="1.5"/>
            {/* Survey lines */}
            <line x1="60" y1="140" x2="140" y2="140" stroke="#F97316" strokeWidth="1" strokeDasharray="4 2"/>
            <line x1="80" y1="155" x2="120" y2="155" stroke="#F97316" strokeWidth="1" strokeDasharray="4 2"/>
          </svg>
        </div>
      </div>

      {/* Scanning animation ring */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F97316] opacity-10"
        animate={{ scale: [1, 2, 3], opacity: [0.2, 0.1, 0] }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
        style={{ width: 300, height: 300 }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#F97316]/10 border border-[#F97316]/30 rounded-full px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
            <span className="text-[#F97316] text-sm font-medium font-inter">Licensed & Certified Surveyors</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-plex text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Precision Surveying
            <br />
            <span className="text-[#F97316]">for Every Project</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-inter text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl"
          >
            From boundary disputes to large-scale construction — LandBridge delivers
            survey-grade accuracy with cutting-edge drone technology, GPS systems,
            and decades of field expertise.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <a
              href="#contact"
              className="bg-[#F97316] hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all hover:shadow-2xl hover:shadow-orange-500/40 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
            >
              Get Survey Quote
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#services"
              className="border border-gray-500 hover:border-[#F97316] text-gray-300 hover:text-[#F97316] font-semibold px-8 py-4 rounded-xl text-lg transition-all inline-flex items-center justify-center gap-2"
            >
              View Services
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-3 gap-8 border-t border-gray-700 pt-8"
          >
            {[
              { value: "2,400+", label: "Surveys Completed" },
              { value: "25 yrs", label: "Industry Experience" },
              { value: "±0.01ft", label: "Survey Accuracy" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-[#F97316] font-plex">{stat.value}</div>
                <div className="text-gray-400 text-sm font-inter mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-[#F97316] rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
