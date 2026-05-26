"use client";

import React from "react";
import Link from "next/link";

const portalTools = [
  {
    title: "VTU Exam & RV Form",
    description: "Prepare and download the official exam, revaluation, or photocopy application form for VTU Belagavi.",
    path: "/vtuexamform",
    icon: (
      <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    badge: "VTU Portal",
    accentColor: "from-indigo-500 to-blue-600",
    shadowColor: "hover:shadow-indigo-100",
  },
  {
    title: "VTU Provisional Results",
    description: "Search provisional results by entering your USN and semester. Calculates SGPA and prints result sheets.",
    path: "/vturesult",
    icon: (
      <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    badge: "VTU Results",
    accentColor: "from-blue-500 to-cyan-600",
    shadowColor: "hover:shadow-blue-100",
  },
  {
    title: "Student Self-Declaration",
    description: "Draft the student undertaking for direct disbursement of ARIVU education loan to the college account.",
    path: "/selfdeclarationform",
    icon: (
      <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    badge: "KMDC Loan",
    accentColor: "from-emerald-500 to-teal-600",
    shadowColor: "hover:shadow-emerald-100",
  },
  {
    title: "Parent Self-Declaration",
    description: "Generate the parent/guardian income declaration and repayment agreement for KMDC credit approval.",
    path: "/parentdeclaration",
    icon: (
      <svg className="w-8 h-8 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    badge: "KMDC Loan",
    accentColor: "from-teal-500 to-cyan-600",
    shadowColor: "hover:shadow-teal-100",
  },
  {
    title: "KMDC Indemnity Bond",
    description: "Generate the legal Rs. 50 stamp paper agreement/notary bond required for ARIVU education loans.",
    path: "/indemnitybond",
    icon: (
      <svg className="w-8 h-8 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    badge: "Legal Paper",
    accentColor: "from-violet-500 to-purple-600",
    shadowColor: "hover:shadow-violet-100",
  },
  {
    title: "KSRTC Student Bus Pass",
    description: "Generate the concession student bus pass application form for KSRTC Karnataka road transport.",
    path: "/buspassform",
    icon: (
      <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2H7a2 2 0 01-2-2v-8z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18h12M9 22v-2m6 2v-2" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h8" />
      </svg>
    ),
    badge: "Bus Pass",
    accentColor: "from-orange-500 to-red-600",
    shadowColor: "hover:shadow-orange-100",
  },
  {
    title: "SSP Scholarship Declaration",
    description: "Prepare the family income and academic status undertaking required for Karnataka SSP scholarship application.",
    path: "/sspscholarshipform",
    icon: (
      <svg className="w-8 h-8 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
      </svg>
    ),
    badge: "Scholarship",
    accentColor: "from-amber-500 to-yellow-600",
    shadowColor: "hover:shadow-amber-100",
  },
];

export default function HomePage() {
  return (
    <div className="flex-1 bg-gradient-to-br from-slate-50 via-slate-100 to-indigo-50/20 text-gray-900 pb-16">
      
      {/* Hero Banner Section */}
      <div className="relative overflow-hidden py-16 sm:py-24 border-b border-gray-200 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="px-3.5 py-1.5 text-xs font-bold bg-blue-50 text-blue-700 rounded-full border border-blue-150 uppercase tracking-widest">
            Awaiting Submission Assistance
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900">
            Official Student Forms Portal
          </h1>
          <p className="mt-4 text-base sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Fill out forms dynamically, preview official formatted styles, and generate high-fidelity printouts or PDF documents instantly.
          </p>
        </div>
        {/* Background Decorative Mesh Gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl -translate-y-12"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-300/10 rounded-full blur-3xl translate-y-12"></div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-8 flex items-center gap-2">
          <span className="w-2.5 h-6 bg-blue-600 rounded-full"></span>
          Form Generators & Services
        </h2>

        {/* Grid of Tools */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portalTools.map((tool) => (
            <div
              key={tool.path}
              className={`bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-xl ${tool.shadowColor} hover:-translate-y-1.5 transition-all duration-300 flex flex-col group`}
            >
              {/* Tool Badge */}
              <div className="flex justify-between items-center mb-4">
                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-blue-50 transition-colors">
                  {tool.icon}
                </div>
                <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                  {tool.badge}
                </span>
              </div>

              {/* Tool Info */}
              <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                {tool.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 flex-1 leading-relaxed">
                {tool.description}
              </p>

              {/* Link Trigger Button */}
              <Link
                href={tool.path}
                className={`mt-6 w-full py-2.5 rounded-xl font-bold text-sm text-center text-white bg-gradient-to-r ${tool.accentColor} shadow-md group-hover:shadow-lg active:scale-[0.98] transition-all`}
              >
                Launch Tool
              </Link>
            </div>
          ))}
        </div>

        {/* User Guide Section */}
        <div className="mt-16 bg-white rounded-2xl border border-slate-150 p-8 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            How it works
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <div className="text-xl font-black text-blue-600 bg-blue-50 w-8 h-8 rounded-full flex items-center justify-center">1</div>
              <h4 className="font-bold text-slate-800">Fill Details</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Enter student, academic, or guarantor information into our easy-to-use guided input fields.</p>
            </div>
            <div className="space-y-2">
              <div className="text-xl font-black text-blue-600 bg-blue-50 w-8 h-8 rounded-full flex items-center justify-center">2</div>
              <h4 className="font-bold text-slate-800">Live Calculations</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Fares, credits, CGPA, and loan amounts are computed automatically in real-time according to official rules.</p>
            </div>
            <div className="space-y-2">
              <div className="text-xl font-black text-blue-600 bg-blue-50 w-8 h-8 rounded-full flex items-center justify-center">3</div>
              <h4 className="font-bold text-slate-800">Save / Print PDF</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Click download to trigger a calibrated A4 printer layout for immediate paper printing or saving to local PDF.</p>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
