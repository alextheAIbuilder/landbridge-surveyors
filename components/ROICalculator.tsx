"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ROICalculator() {
  const [propertyValue, setPropertyValue] = useState(350000);
  const [surveyType, setSurveyType] = useState("boundary");
  const [disputeRisk, setDisputeRisk] = useState("medium");

  const surveyTypes: Record<string, { cost: number; name: string }> = {
    boundary: { cost: 1200, name: "Boundary Survey" },
    topographic: { cost: 2500, name: "Topographic Survey" },
    alta: { cost: 4500, name: "ALTA/NSPS Survey" },
    construction: { cost: 3500, name: "Construction Survey" },
    flood: { cost: 650, name: "Flood Certification" },
  };

  const riskMultipliers: Record<string, number> = {
    low: 0.01,
    medium: 0.03,
    high: 0.08,
  };

  const riskLabels: Record<string, string> = {
    low: "Low (undeveloped rural)",
    medium: "Medium (suburban residential)",
    high: "High (commercial / contested)",
  };

  const disputeRiskCost = propertyValue * riskMultipliers[disputeRisk];
  const surveyCost = surveyTypes[surveyType].cost;
  const potentialSavings = disputeRiskCost - surveyCost;
  const roi = ((potentialSavings / surveyCost) * 100).toFixed(0);
  const roiPositive = potentialSavings > 0;

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-[#F97316]/10 text-[#F97316] text-sm font-semibold px-4 py-2 rounded-full font-inter mb-4">
            Interactive Tool
          </span>
          <h2 className="font-plex text-4xl md:text-5xl font-bold text-[#1E293B] mb-4">
            Survey ROI Calculator
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto">
            See how much a professional survey could save you compared to the cost
            of boundary disputes or legal complications.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {/* Inputs */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
            <h3 className="font-plex text-xl font-bold text-[#1E293B] mb-6">Your Property Details</h3>

            {/* Property Value */}
            <div className="mb-7">
              <label className="block font-inter text-sm font-semibold text-gray-600 mb-2">
                Property Value
              </label>
              <div className="text-3xl font-bold text-[#1E293B] font-plex mb-3">
                ${propertyValue.toLocaleString()}
              </div>
              <input
                type="range"
                min={50000}
                max={2000000}
                step={25000}
                value={propertyValue}
                onChange={(e) => setPropertyValue(Number(e.target.value))}
                className="w-full accent-[#F97316]"
              />
              <div className="flex justify-between text-xs text-gray-400 font-inter mt-1">
                <span>$50K</span>
                <span>$2M</span>
              </div>
            </div>

            {/* Survey Type */}
            <div className="mb-7">
              <label className="block font-inter text-sm font-semibold text-gray-600 mb-3">
                Survey Type Needed
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(surveyTypes).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => setSurveyType(key)}
                    className={`p-3 rounded-xl border text-sm font-inter font-medium transition-all ${
                      surveyType === key
                        ? "bg-[#1E293B] border-[#1E293B] text-white"
                        : "bg-white border-gray-200 text-gray-600 hover:border-[#F97316]"
                    }`}
                  >
                    {val.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Dispute Risk */}
            <div>
              <label className="block font-inter text-sm font-semibold text-gray-600 mb-3">
                Dispute / Litigation Risk
              </label>
              <div className="space-y-2">
                {Object.entries(riskLabels).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setDisputeRisk(key)}
                    className={`w-full p-3 rounded-xl border text-sm font-inter text-left transition-all ${
                      disputeRisk === key
                        ? "bg-[#F97316]/10 border-[#F97316] text-[#1E293B]"
                        : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <span className={`font-medium capitalize ${disputeRisk === key ? "text-[#F97316]" : ""}`}>
                      {key}:
                    </span>{" "}
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="flex flex-col gap-5">
            {/* Survey cost */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="text-sm font-inter text-gray-500 mb-1">Survey Investment</div>
              <div className="text-4xl font-bold text-[#1E293B] font-plex">
                ${surveyCost.toLocaleString()}
              </div>
              <div className="text-sm text-gray-400 font-inter">{surveyTypes[surveyType].name}</div>
            </div>

            {/* Risk cost */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="text-sm font-inter text-gray-500 mb-1">Potential Dispute Cost (without survey)</div>
              <div className="text-4xl font-bold text-red-500 font-plex">
                ${disputeRiskCost.toLocaleString()}
              </div>
              <div className="text-sm text-gray-400 font-inter">
                Based on {(riskMultipliers[disputeRisk] * 100).toFixed(0)}% property value risk
              </div>
            </div>

            {/* ROI */}
            <div className={`rounded-2xl p-6 ${roiPositive ? "bg-[#1E293B]" : "bg-gray-800"}`}>
              <div className="text-sm font-inter text-gray-400 mb-1">Potential Savings</div>
              <div className={`text-5xl font-bold font-plex mb-2 ${roiPositive ? "text-[#F97316]" : "text-gray-400"}`}>
                {roiPositive ? "+" : ""}${Math.abs(potentialSavings).toLocaleString()}
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-inter ${roiPositive ? "text-green-400" : "text-gray-500"}`}>
                  {roiPositive ? `${roi}% ROI on survey investment` : "Survey still protects your asset"}
                </span>
              </div>
              <p className="font-inter text-gray-400 text-sm mt-4">
                * Estimate based on average dispute litigation costs.
                Actual savings may vary. Consult our surveyors for a precise assessment.
              </p>
            </div>

            <a
              href="#contact"
              className="bg-[#F97316] hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl text-center transition-all hover:shadow-lg hover:shadow-orange-500/30 font-inter"
            >
              Get Exact Quote →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
