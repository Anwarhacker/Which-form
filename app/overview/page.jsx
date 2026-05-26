"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";

const allForms = [
  {
    title: "VTU Exam & RV Form",
    description: "Prepare and download the official exam, revaluation, or photocopy application form for VTU Belagavi.",
    path: "/vtuexamform",
    category: "VTU",
    badge: "VTU Portal",
    estTime: "4 mins",
    requirements: ["USN (University Seat Number)", "Semester number", "Subject codes & names", "Fee payment details"],
    icon: (
      <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    accentColor: "from-indigo-500 to-blue-600",
    shadowColor: "hover:shadow-indigo-100",
  },
  {
    title: "VTU Provisional Results",
    description: "Search provisional results by entering your USN and semester. Calculates SGPA and prints result sheets.",
    path: "/vturesult",
    category: "VTU",
    badge: "VTU Results",
    estTime: "2 mins",
    requirements: ["USN (University Seat Number)", "Semester number"],
    icon: (
      <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    accentColor: "from-blue-500 to-cyan-600",
    shadowColor: "hover:shadow-blue-100",
  },
  {
    title: "Student Self-Declaration",
    description: "Draft the student undertaking for direct disbursement of ARIVU education loan to the college account.",
    path: "/selfdeclarationform",
    category: "KMDC Loan",
    badge: "KMDC Loan",
    estTime: "3 mins",
    requirements: ["Student & parent personal info", "College and course info", "ARIVU application details", "College bank account number & IFSC"],
    icon: (
      <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    accentColor: "from-emerald-500 to-teal-600",
    shadowColor: "hover:shadow-emerald-100",
  },
  {
    title: "Parent Self-Declaration",
    description: "Generate the parent/guardian income declaration and repayment agreement for KMDC credit approval.",
    path: "/parentdeclaration",
    category: "KMDC Loan",
    badge: "KMDC Loan",
    estTime: "3 mins",
    requirements: ["Parent/guardian occupation & income", "KMDC Loan details", "Signature declarations"],
    icon: (
      <svg className="w-8 h-8 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    accentColor: "from-teal-500 to-cyan-600",
    shadowColor: "hover:shadow-teal-100",
  },
  {
    title: "KMDC Indemnity Bond",
    description: "Generate the legal Rs. 50 stamp paper agreement/notary bond required for ARIVU education loans.",
    path: "/indemnitybond",
    category: "Legal",
    badge: "Legal Paper",
    estTime: "5 mins",
    requirements: ["Rs. 50 Stamp paper value details", "Indemnity details (loan amount)", "Notary stamp & seal", "Witness information"],
    icon: (
      <svg className="w-8 h-8 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    accentColor: "from-violet-500 to-purple-600",
    shadowColor: "hover:shadow-violet-100",
  },
  {
    title: "KSRTC Student Bus Pass",
    description: "Generate the concession student bus pass application form for KSRTC Karnataka road transport.",
    path: "/buspassform",
    category: "Travel",
    badge: "Bus Pass",
    estTime: "3 mins",
    requirements: ["Student & parent details", "College name & route details", "Concession category", "Admission number / USN"],
    icon: (
      <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2H7a2 2 0 01-2-2v-8z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18h12M9 22v-2m6 2v-2" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h8" />
      </svg>
    ),
    accentColor: "from-orange-500 to-red-600",
    shadowColor: "hover:shadow-orange-100",
  },
  {
    title: "SSP Scholarship Declaration",
    description: "Prepare the family income and academic status undertaking required for Karnataka SSP scholarship application.",
    path: "/sspscholarshipform",
    category: "Scholarship",
    badge: "Scholarship",
    estTime: "4 mins",
    requirements: ["Student & parent Aadhaar details", "Caste & Income Certificate RD Numbers", "Annual family income details", "College & course information"],
    icon: (
      <svg className="w-8 h-8 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
      </svg>
    ),
    accentColor: "from-amber-500 to-yellow-600",
    shadowColor: "hover:shadow-amber-100",
  },
];

const categories = ["All", "VTU", "KMDC Loan", "Scholarship", "Travel", "Legal"];

export default function OverviewPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredForms = useMemo(() => {
    return allForms.filter((form) => {
      const matchesSearch =
        form.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        form.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || form.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="flex-1 bg-gradient-to-br from-slate-50 via-slate-100 to-indigo-50/20 text-gray-900 pb-16">

      {/* Banner / Header */}
      <div className="relative overflow-hidden py-16 border-b border-gray-200 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="px-3.5 py-1.5 text-xs font-bold bg-blue-50 text-blue-700 rounded-full border border-blue-150 uppercase tracking-widest">
            Forms Directory
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Form Templates Overview
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Browse, search, and filter all available documents in our portal. Find the specific form you need, check its requirements, and launch the interactive builder instantly.
          </p>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl -translate-y-12"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-300/10 rounded-full blur-3xl translate-y-12"></div>
      </div>

      {/* Interactive Toolbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-150 shadow-sm">

          {/* Search bar */}
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search forms by name or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-100"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Results Info */}
        <div className="mt-6 flex justify-between items-center px-1">
          <p className="text-sm font-medium text-slate-500">
            Showing <span className="text-slate-800 font-bold">{filteredForms.length}</span> of {allForms.length} forms
          </p>
          {selectedCategory !== "All" || searchQuery ? (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 cursor-pointer"
            >
              Reset filters
            </button>
          ) : null}
        </div>

        {/* Forms Directory Grid */}
        {filteredForms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
            {filteredForms.map((form) => (
              <div
                key={form.path}
                className={`bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-sm hover:shadow-xl ${form.shadowColor} hover:-translate-y-1.5 transition-all duration-300 flex flex-col group`}
              >
                {/* Header info */}
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div className="p-3.5 bg-slate-50 rounded-xl group-hover:bg-blue-50 transition-colors">
                    {form.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      {form.badge}
                    </span>
                    <span className="text-xs font-medium text-slate-400 bg-slate-50 border border-slate-100 px-2 py-1 rounded-full flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {form.estTime}
                    </span>
                  </div>
                </div>

                {/* Form Title & Description */}
                <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                  {form.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {form.description}
                </p>

                {/* Requirements section */}
                <div className="mt-6 flex-1 bg-slate-50/50 rounded-xl p-4 border border-slate-100">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                    What you'll need:
                  </h4>
                  <ul className="space-y-1.5">
                    {form.requirements.map((req, idx) => (
                      <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                        <svg className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action button */}
                <Link
                  href={form.path}
                  className={`mt-6 w-full py-3 rounded-xl font-bold text-sm text-center text-white bg-gradient-to-r ${form.accentColor} shadow-md group-hover:shadow-lg active:scale-[0.98] transition-all`}
                >
                  Start Form Builder
                </Link>

              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-150 p-12 text-center mt-6">
            <svg className="w-12 h-12 text-slate-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-lg font-bold text-slate-800">No forms found</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
              We couldn't find any forms matching your search criteria. Try modifying your keywords or switching categories.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 px-4 py-2 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl text-sm font-semibold hover:bg-blue-100 transition-colors cursor-pointer"
            >
              Clear Search and Filters
            </button>
          </div>
        )}

        {/* Global info card */}
        <div className="mt-16 bg-white rounded-2xl border border-slate-150 p-8 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Generating Documents with WhichForm
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed mb-6">
            All templates in this portal are programmed to match standard A4 paper configurations. Standardized headings, official margins, and signature blocks align automatically.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-bold text-sm text-slate-800 mb-1">Instant Calculations</h4>
              <p className="text-xs text-slate-500 leading-relaxed">SGPAs and fee computations are done locally on your machine, eliminating double entries.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-bold text-sm text-slate-800 mb-1">A4 Calibrated</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Printing layout hides input controls and navigation elements automatically, delivering clean documents.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-bold text-sm text-slate-800 mb-1">Data Privacy</h4>
              <p className="text-xs text-slate-500 leading-relaxed">WhichForm runs completely client-side. Your private academic or loan details are never saved to a database.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
