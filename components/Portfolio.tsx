"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    category: "Commercial",
    title: "Riverside Commerce Park",
    type: "ALTA/NSPS Survey",
    area: "48 acres",
    location: "Austin, TX",
    description: "Full ALTA survey for a 48-acre mixed-use development. Included utility research, easement mapping, and flood zone analysis.",
    color: "from-blue-900 to-blue-700",
  },
  {
    category: "Residential",
    title: "Meadowbrook Subdivision",
    type: "Subdivision Survey",
    area: "125 lots",
    location: "Denver, CO",
    description: "Complete 125-lot residential subdivision plat from raw land to county-recorded final plat.",
    color: "from-green-900 to-green-700",
  },
  {
    category: "Construction",
    title: "Harbor Bridge Expansion",
    type: "Construction Survey",
    area: "2.4 miles",
    location: "Charleston, SC",
    description: "Multi-phase construction staking for bridge widening project. Provided as-builts and control network.",
    color: "from-gray-800 to-gray-600",
  },
  {
    category: "Topographic",
    title: "Highland Estates Development",
    type: "Topographic Survey",
    area: "320 acres",
    location: "Phoenix, AZ",
    description: "Drone-based LiDAR topographic survey of a 320-acre hillside development site. Delivered 1-foot contours.",
    color: "from-orange-900 to-orange-700",
  },
  {
    category: "Boundary",
    title: "Downtown Historic District",
    type: "Boundary Survey",
    area: "12 parcels",
    location: "Savannah, GA",
    description: "Complex 12-parcel boundary research and survey in a historic district with 200-year-old deed records.",
    color: "from-purple-900 to-purple-700",
  },
  {
    category: "Flood",
    title: "Parkview Residential",
    type: "LOMA Application",
    area: "85 homes",
    location: "Houston, TX",
    description: "Elevation certificate campaign for 85 homes. Successfully obtained LOMAs removing 70 homes from flood zone.",
    color: "from-teal-900 to-teal-700",
  },
];

const categories = ["All", "Commercial", "Residential", "Construction", "Topographic", "Boundary", "Flood"];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = projects.filter(
    (p) => activeFilter === "All" || p.category === activeFilter
  );

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-[#F97316]/10 text-[#F97316] text-sm font-semibold px-4 py-2 rounded-full font-inter mb-4">
            Project Portfolio
          </span>
          <h2 className="font-plex text-4xl md:text-5xl font-bold text-[#1E293B] mb-4">
            Work That Speaks for Itself
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto">
            Hundreds of successful surveys across residential, commercial, and infrastructure projects.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-inter font-medium transition-all ${
                activeFilter === cat
                  ? "bg-[#1E293B] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all"
            >
              {/* Visual header */}
              <div className={`bg-gradient-to-br ${project.color} h-48 relative p-6 flex flex-col justify-between`}>
                <div className="flex items-start justify-between">
                  <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <span className="text-white/70 text-sm font-inter">{project.area}</span>
                </div>
                {/* Survey pattern */}
                <div className="absolute inset-0 opacity-10">
                  <svg width="100%" height="100%">
                    <defs>
                      <pattern id={`grid-${index}`} width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#grid-${index})`} />
                  </svg>
                </div>
                <div>
                  <span className="text-[#F97316] text-xs font-mono uppercase tracking-wider">{project.type}</span>
                </div>
              </div>

              <div className="p-6 bg-white">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-plex text-lg font-bold text-[#1E293B]">{project.title}</h3>
                </div>
                <div className="flex items-center gap-1 text-gray-400 text-sm font-inter mb-3">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {project.location}
                </div>
                <p className="font-inter text-gray-500 text-sm leading-relaxed">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
