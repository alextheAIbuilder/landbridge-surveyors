"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Marcus Thompson",
    role: "Real Estate Developer",
    company: "Thornwood Capital Group",
    text: "LandBridge delivered our ALTA survey in 10 days — three weeks ahead of our closing deadline. Their attention to detail prevented a major title issue that would have cost us the deal.",
    rating: 5,
    initials: "MT",
    bg: "bg-blue-600",
  },
  {
    name: "Sarah Chen",
    role: "City Engineer",
    company: "City of Riverside, CA",
    text: "We've used LandBridge on 14 infrastructure projects over the past 8 years. Their construction staking accuracy is unmatched — we've never had a layout error on any project.",
    rating: 5,
    initials: "SC",
    bg: "bg-green-600",
  },
  {
    name: "Bob and Linda Martinez",
    role: "Property Owners",
    company: "Residential",
    text: "Our neighbor was claiming 3 feet of our property. LandBridge's boundary survey settled the dispute in days with clear documentation. Best $1,200 we ever spent.",
    rating: 5,
    initials: "BM",
    bg: "bg-orange-600",
  },
  {
    name: "James Whitfield",
    role: "Structural Engineer, PE",
    company: "Whitfield & Associates",
    text: "The topographic data quality from LandBridge's drone surveys is exceptional. Their point cloud deliverables integrate perfectly into our Revit workflow. Highly recommended.",
    rating: 5,
    initials: "JW",
    bg: "bg-purple-600",
  },
  {
    name: "Rachel Nguyen",
    role: "Title Officer",
    company: "First American Title",
    text: "LandBridge consistently provides the cleanest ALTA surveys I review. Their exception lists are thorough and their reports are always lender-ready on first submission.",
    rating: 5,
    initials: "RN",
    bg: "bg-teal-600",
  },
  {
    name: "David Park",
    role: "General Contractor",
    company: "Park Construction Inc.",
    text: "Fast, accurate, professional. LandBridge's flood cert work removed 40 of my clients from the SFHA. The insurance savings paid for the surveys many times over.",
    rating: 5,
    initials: "DP",
    bg: "bg-red-600",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-[#F97316]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-[#F97316]/10 text-[#F97316] text-sm font-semibold px-4 py-2 rounded-full font-inter mb-4">
            Client Reviews
          </span>
          <h2 className="font-plex text-4xl md:text-5xl font-bold text-[#1E293B] mb-4">
            Trusted by Professionals
          </h2>
          <div className="flex items-center justify-center gap-3 mb-2">
            <StarRating count={5} />
            <span className="font-plex font-bold text-2xl text-[#1E293B]">4.9/5</span>
          </div>
          <p className="font-inter text-gray-400 text-sm">Based on 340+ verified reviews</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-all"
            >
              <StarRating count={t.rating} />
              <p className="font-inter text-gray-600 text-sm leading-relaxed mt-4 mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className={`w-10 h-10 rounded-full ${t.bg} flex items-center justify-center text-white font-bold text-sm font-plex`}>
                  {t.initials}
                </div>
                <div>
                  <div className="font-plex font-semibold text-[#1E293B] text-sm">{t.name}</div>
                  <div className="font-inter text-gray-400 text-xs">{t.role} · {t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
