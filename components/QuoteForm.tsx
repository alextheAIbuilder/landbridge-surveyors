"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function QuoteForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    surveyType: "",
    propertyAddress: "",
    acreage: "",
    legalDescription: "",
    deadline: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#1E293B]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block bg-[#F97316]/15 text-[#F97316] text-sm font-semibold px-4 py-2 rounded-full font-inter mb-6">
              Request a Quote
            </span>
            <h2 className="font-plex text-4xl md:text-5xl font-bold text-white mb-6">
              Start Your Survey Project Today
            </h2>
            <p className="font-inter text-gray-400 text-lg leading-relaxed mb-8">
              Fill out the form and a licensed surveyor will contact you within
              one business day with a detailed quote.
            </p>

            <div className="space-y-6">
              {[
                { icon: "📍", title: "Property Consultation", text: "We review your parcel details and recommend the right survey type." },
                { icon: "📋", title: "Detailed Quote", text: "Receive a transparent, itemized quote within 24 hours." },
                { icon: "📅", title: "Scheduling", text: "Once approved, we schedule fieldwork to meet your project timeline." },
                { icon: "✅", title: "Delivery", text: "Receive stamped drawings, CAD files, and a complete survey report." },
              ].map((step) => (
                <div key={step.title} className="flex gap-4">
                  <span className="text-2xl">{step.icon}</span>
                  <div>
                    <div className="font-plex font-semibold text-white mb-1">{step.title}</div>
                    <div className="font-inter text-gray-400 text-sm">{step.text}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-5 bg-[#F97316]/10 border border-[#F97316]/30 rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <svg className="w-5 h-5 text-[#F97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="font-plex font-bold text-white">Call us directly</span>
              </div>
              <a href="tel:+18005551234" className="text-[#F97316] font-bold text-xl font-plex">(800) 555-1234</a>
              <div className="text-gray-400 text-sm font-inter mt-1">Mon–Fri 7:00am – 6:00pm CT</div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {submitted ? (
              <div className="bg-[#0f1923] border border-green-500/30 rounded-2xl p-12 text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-plex text-2xl font-bold text-white mb-3">Quote Request Sent!</h3>
                <p className="font-inter text-gray-400">
                  A licensed surveyor will contact you within one business day to discuss your project.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#0f1923] border border-gray-700 rounded-2xl p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-inter font-medium text-gray-400 mb-2">Full Name *</label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-[#1E293B] border border-gray-600 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-[#F97316] transition-colors"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-inter font-medium text-gray-400 mb-2">Company (optional)</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-[#1E293B] border border-gray-600 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-[#F97316] transition-colors"
                      placeholder="Your company"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-inter font-medium text-gray-400 mb-2">Email *</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-[#1E293B] border border-gray-600 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-[#F97316] transition-colors"
                      placeholder="john@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-inter font-medium text-gray-400 mb-2">Phone *</label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-[#1E293B] border border-gray-600 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-[#F97316] transition-colors"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-inter font-medium text-gray-400 mb-2">Survey Type *</label>
                  <select
                    required
                    name="surveyType"
                    value={formData.surveyType}
                    onChange={handleChange}
                    className="w-full bg-[#1E293B] border border-gray-600 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-[#F97316] transition-colors"
                  >
                    <option value="">Select survey type</option>
                    <option>Boundary Survey</option>
                    <option>Topographic Survey</option>
                    <option>ALTA/NSPS Survey</option>
                    <option>Construction Survey</option>
                    <option>Subdivision Survey</option>
                    <option>Flood Elevation Certificate</option>
                    <option>Not sure — need advice</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-inter font-medium text-gray-400 mb-2">Property Address *</label>
                  <input
                    required
                    type="text"
                    name="propertyAddress"
                    value={formData.propertyAddress}
                    onChange={handleChange}
                    className="w-full bg-[#1E293B] border border-gray-600 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-[#F97316] transition-colors"
                    placeholder="123 Main St, City, State, ZIP"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-inter font-medium text-gray-400 mb-2">Approximate Acreage</label>
                    <input
                      type="text"
                      name="acreage"
                      value={formData.acreage}
                      onChange={handleChange}
                      className="w-full bg-[#1E293B] border border-gray-600 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-[#F97316] transition-colors"
                      placeholder="e.g. 2.5 acres"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-inter font-medium text-gray-400 mb-2">Desired Completion Date</label>
                    <input
                      type="date"
                      name="deadline"
                      value={formData.deadline}
                      onChange={handleChange}
                      className="w-full bg-[#1E293B] border border-gray-600 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-[#F97316] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-inter font-medium text-gray-400 mb-2">Legal Description (if known)</label>
                  <input
                    type="text"
                    name="legalDescription"
                    value={formData.legalDescription}
                    onChange={handleChange}
                    className="w-full bg-[#1E293B] border border-gray-600 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-[#F97316] transition-colors"
                    placeholder="Lot X, Block Y, Subdivision Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-inter font-medium text-gray-400 mb-2">Additional Notes</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={3}
                    className="w-full bg-[#1E293B] border border-gray-600 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-[#F97316] transition-colors resize-none"
                    placeholder="Any special requirements or questions..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#F97316] hover:bg-orange-600 text-white font-semibold py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-orange-500/30 font-inter text-lg"
                >
                  Submit Quote Request →
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
