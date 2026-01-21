"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  GraduationCap,
  ShoppingCart,
  Monitor,
  Layers,
  ChevronRight,
  Check,
  Rocket,
} from "lucide-react";

export default function StartProjectPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    category: "",
    fullName: "",
    email: "",
    budget: "",
    timeline: "",
    description: "",
    reference: "",
  });

  const categories = [
    {
      id: "lms",
      title: "LMS Platform",
      desc: "Online courses & education",
      icon: <GraduationCap size={28} />,
    },
    {
      id: "market",
      title: "Marketplace",
      desc: "Multi-vendor e-commerce",
      icon: <ShoppingCart size={28} />,
    },
    {
      id: "profile",
      title: "Company Profile",
      desc: "Professional business site",
      icon: <Monitor size={28} />,
    },
    {
      id: "custom",
      title: "Custom Web App",
      desc: "SaaS or specialized tool",
      icon: <Layers size={28} />,
    },
  ];

  return (
    <main className="bg-black min-h-screen text-white flex flex-col">
      <Navbar />

      <section className="flex-1 pt-32 pb-20 px-6">
        {/* Header & Stepper */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Start Your Project</h1>
          <p className="text-zinc-500 text-lg">
            Tell us about your vision, and we'll help you build it.
          </p>

          <div className="flex justify-center items-center gap-4 mt-12">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${step > 1 ? "bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)]" : "bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)]"}`}
            >
              {step > 1 ? <Check size={20} /> : "1"}
            </div>
            <div
              className={`h-[2px] w-16 transition-colors ${step > 1 ? "bg-blue-600" : "bg-zinc-800"}`}
            />

            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${step === 2 ? "bg-blue-600 border-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)]" : step > 2 ? "bg-blue-600 border-blue-600" : "border-zinc-800 text-zinc-600"}`}
            >
              {step > 2 ? <Check size={20} /> : "2"}
            </div>
            <div
              className={`h-[2px] w-16 transition-colors ${step > 2 ? "bg-blue-600" : "bg-zinc-800"}`}
            />

            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${step === 3 ? "bg-blue-600 border-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)]" : "border-zinc-800 text-zinc-600"}`}
            >
              3
            </div>
          </div>
        </div>

        {/* Card Container */}
        <div className="max-w-5xl mx-auto bg-[#0a0a0a] border border-zinc-900 rounded-[2.5rem] p-8 md:p-16 shadow-2xl">
          {/* STEP 1: CATEGORY */}
          {step === 1 && (
            <div className="animate-in fade-in duration-500">
              <h2 className="text-3xl font-bold mb-10">
                What are you building?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() =>
                      setFormData({ ...formData, category: cat.id })
                    }
                    className={`p-8 rounded-2xl border-2 cursor-pointer transition-all group ${formData.category === cat.id ? "border-blue-600 bg-blue-600/5 ring-1 ring-blue-600" : "border-zinc-900 bg-zinc-900/20 hover:border-zinc-700"}`}
                  >
                    <div
                      className={`mb-5 ${formData.category === cat.id ? "text-blue-500" : "text-zinc-500 group-hover:text-zinc-300"}`}
                    >
                      {cat.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{cat.title}</h3>
                    <p className="text-zinc-500">{cat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: DETAILS */}
          {step === 2 && (
            <div className="animate-in slide-in-from-right duration-500">
              <h2 className="text-3xl font-bold mb-10">Project Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <InputGroup
                  label="Full Name"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(val: string) =>
                    setFormData({ ...formData, fullName: val })
                  }
                />
                <InputGroup
                  label="Email Address"
                  placeholder="john@example.com"
                  type="email"
                  value={formData.email}
                  onChange={(val: string) =>
                    setFormData({ ...formData, email: val })
                  }
                />
                <SelectGroup
                  label="Estimated Budget"
                  options={["$500 - $1,000", "$1,000 - $5,000", "$5,000+"]}
                  onChange={(val: string) =>
                    setFormData({ ...formData, budget: val })
                  }
                />
                <SelectGroup
                  label="Expected Timeline"
                  options={["1 Month (Urgent)", "2-3 Months", "3+ Months"]}
                  onChange={(val: string) =>
                    setFormData({ ...formData, timeline: val })
                  }
                />
              </div>
            </div>
          )}

          {/* STEP 3: FINAL DETAILS */}
          {step === 3 && (
            <div className="animate-in slide-in-from-right duration-500">
              <h2 className="text-3xl font-bold mb-10">Final Details</h2>
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-zinc-400 ml-1">
                    Project Description
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Describe your project features, goals, and any specific requirements..."
                    className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-4 px-6 focus:outline-none focus:border-blue-600 transition-all resize-none"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <InputGroup
                  label="Reference Websites (Optional)"
                  placeholder="e.g. airbnb.com, udemy.com"
                  value={formData.reference}
                  onChange={(val: string) =>
                    setFormData({ ...formData, reference: val })
                  }
                />
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center mt-16">
            <button
              onClick={() => setStep(step - 1)}
              className={`px-8 py-3 rounded-xl font-bold transition-all ${step === 1 ? "opacity-0 pointer-events-none" : "bg-zinc-900/50 text-white hover:bg-zinc-800"}`}
            >
              Back
            </button>
            <button
              onClick={() =>
                step < 3 ? setStep(step + 1) : alert("Project Submitted!")
              }
              className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-3.5 rounded-full font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
            >
              {step === 3 ? "Submit Project" : "Next Step"}{" "}
              {step === 3 ? <Rocket size={18} /> : <ChevronRight size={18} />}
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

// Sub-components untuk kerapihan
function InputGroup({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
}: any) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-zinc-400 ml-1">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-4 px-6 focus:outline-none focus:border-blue-600 transition-all"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function SelectGroup({ label, options, onChange }: any) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-zinc-400 ml-1">
        {label}
      </label>
      <select
        className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-4 px-6 focus:outline-none focus:border-blue-600 transition-all text-zinc-400"
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select an option</option>
        {options.map((opt: string) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
