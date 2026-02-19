"use client";

import { motion } from "framer-motion";

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
      </svg>
    ),
    title: "Boundary Surveys",
    description: "Precisely locate and mark property boundaries. Resolve encroachments and establish legal lines of ownership.",
    features: ["Corner monuments set", "Legal descriptions", "Deed research"],
    price: "From $850",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
    title: "Topographic Surveys",
    description: "Detailed elevation mapping and terrain analysis for engineering, design, and development projects.",
    features: ["2D/3D contour maps", "Drone LiDAR available", "CAD deliverables"],
    price: "From $1,200",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
    title: "ALTA/NSPS Surveys",
    description: "The gold standard for commercial real estate transactions. Full ALTA Table A compliance for lenders and title companies.",
    features: ["Lender compliant", "Title insurance ready", "Zoning analysis"],
    price: "From $3,500",
    featured: true,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
    ),
    title: "Construction Surveys",
    description: "Stake out building locations, utilities, roads, and infrastructure with millimeter-level precision.",
    features: ["As-built surveys", "Grade staking", "Volume calculations"],
    price: "Custom quote",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
    title: "Subdivision Surveys",
    description: "Complete plat preparation, lot creation, and approval coordination with municipalities.",
    features: ["Plat maps", "Municipal approval", "Legal lot creation"],
    price: "From $5,000",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
    title: "Flood Certifications",
    description: "FEMA Elevation Certificates and LOMA applications to challenge incorrect flood zone designations.",
    features: ["FEMA compliant", "LOMA applications", "Insurance savings"],
    price: "From $450",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-[#F97316]/10 text-[#F97316] text-sm font-semibold px-4 py-2 rounded-full font-inter mb-4">
            Our Services
          </span>
          <h2 className="font-plex text-4xl md:text-5xl font-bold text-[#1E293B] mb-4">
            Comprehensive Survey Solutions
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto">
            Whatever your project demands, we have the expertise and technology to deliver
            precise, court-admissible survey results.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 border transition-all hover:-translate-y-1 hover:shadow-xl group cursor-pointer ${
                service.featured
                  ? "bg-[#1E293B] border-[#F97316] text-white"
                  : "bg-white border-gray-200 hover:border-[#F97316]/50"
              }`}
            >
              {service.featured && (
                <div className="absolute top-4 right-4 bg-[#F97316] text-white text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                service.featured ? "bg-[#F97316]/20 text-[#F97316]" : "bg-[#1E293B]/5 text-[#1E293B] group-hover:bg-[#F97316]/10 group-hover:text-[#F97316]"
              } transition-colors`}>
                {service.icon}
              </div>

              <h3 className={`font-plex text-xl font-bold mb-3 ${service.featured ? "text-white" : "text-[#1E293B]"}`}>
                {service.title}
              </h3>
              <p className={`font-inter text-sm leading-relaxed mb-4 ${service.featured ? "text-gray-300" : "text-gray-500"}`}>
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feat) => (
                  <li key={feat} className={`flex items-center gap-2 text-sm font-inter ${service.featured ? "text-gray-300" : "text-gray-600"}`}>
                    <svg className="w-4 h-4 text-[#F97316] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>

              <div className={`flex items-center justify-between pt-4 border-t ${service.featured ? "border-gray-600" : "border-gray-100"}`}>
                <span className={`font-plex font-bold text-lg ${service.featured ? "text-[#F97316]" : "text-[#1E293B]"}`}>
                  {service.price}
                </span>
                <a href="#contact" className={`text-sm font-medium ${service.featured ? "text-[#F97316]" : "text-[#F97316]"} hover:underline`}>
                  Request →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
