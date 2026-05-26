"use client";

import React, { useState } from "react";

// Seeded random number generator to ensure search for same USN yields same result
function seededRandom(seedStr) {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = seedStr.charCodeAt(i) + ((hash << 5) - hash);
  }
  return function () {
    const x = Math.sin(hash++) * 10000;
    return x - Math.floor(x);
  };
}

const SEMESTER_SUBJECTS = {
  1: [
    { code: "BMATS101", name: "MATHEMATICS FOR CSE-I", isLab: false },
    { code: "BPHYS102", name: "APPLIED PHYSICS", isLab: false },
    { code: "BPOP103", name: "PRINCIPLES OF PROGRAMMING USING C", isLab: false },
    { code: "BEE104", name: "BASIC ELECTRICAL ENGINEERING", isLab: false },
    { code: "BPHYSL105", name: "APPLIED PHYSICS LAB", isLab: true },
    { code: "BPOP106", name: "COMPUTER PROGRAMMING LAB", isLab: true },
  ],
  2: [
    { code: "BMATS201", name: "MATHEMATICS FOR CSE-II", isLab: false },
    { code: "BCHEM202", name: "APPLIED CHEMISTRY", isLab: false },
    { code: "BCED203", name: "COMPUTER AIDED ENGINEERING DRAWING", isLab: false },
    { code: "BELN204", name: "BASIC ELECTRONICS", isLab: false },
    { code: "BCHEML205", name: "APPLIED CHEMISTRY LAB", isLab: true },
  ],
  3: [
    { code: "BCS301", name: "MATHEMATICS FOR COMPUTER SCIENCE", isLab: false },
    { code: "BCS302", name: "DATA STRUCTURES AND APPLICATIONS", isLab: false },
    { code: "BCS303", name: "COMPUTER ORGANIZATION & ARCHITECTURE", isLab: false },
    { code: "BCS304", name: "OBJECT ORIENTED PROGRAMMING WITH C++", isLab: false },
    { code: "BCSL305", name: "DATA STRUCTURES LABORATORY", isLab: true },
    { code: "BCSL306", name: "OBJECT ORIENTED PROGRAMMING LAB", isLab: true },
  ],
  4: [
    { code: "BCS401", name: "ANALYSIS AND DESIGN OF ALGORITHMS", isLab: false },
    { code: "BCS402", name: "DATABASE MANAGEMENT SYSTEMS", isLab: false },
    { code: "BCS403", name: "OPERATING SYSTEMS", isLab: false },
    { code: "BCS404", name: "SOFTWARE ENGINEERING", isLab: false },
    { code: "BCSL405", name: "DESIGN AND ANALYSIS OF ALGORITHMS LAB", isLab: true },
    { code: "BCSL406", name: "DATABASE MANAGEMENT SYSTEMS LAB", isLab: true },
  ],
  5: [
    { code: "BCS501", name: "SOFTWARE ENGINEERING & PROJECT MANAGEMENT", isLab: false },
    { code: "BCS502", name: "COMPUTER NETWORKS", isLab: false },
    { code: "BCS503", name: "THEORY OF COMPUTATION", isLab: false },
    { code: "BCS504", name: "APPLICATION DEVELOPMENT USING PYTHON", isLab: false },
    { code: "BCSL505", name: "COMPUTER NETWORKS LAB", isLab: true },
    { code: "BCS586", name: "MINI PROJECT IN PYTHON", isLab: true },
  ],
  6: [
    { code: "BCS601", name: "CLOUD COMPUTING", isLab: false },
    { code: "BCS602", name: "MACHINE LEARNING", isLab: false },
    { code: "BCS685", name: "PROJECT PHASE I", isLab: false, defaultInternal: 96, defaultExternal: 0 },
    { code: "BCSL606", name: "MACHINE LEARNING LAB", isLab: true },
    { code: "BNSK658", name: "NATIONAL SERVICE SCHEME", isLab: false, defaultInternal: 91, defaultExternal: 0 },
    { code: "BIKS609", name: "INDIAN KNOWLEDGE SYSTEM", isLab: false, defaultInternal: 73, defaultExternal: 0 },
    { code: "BAI654D", name: "INTRODUCTION TO ARTIFICIAL INTELLIGENCE", isLab: false },
    { code: "BCSL657D", name: "DEVOPS", isLab: true },
    { code: "BCS613D", name: "ADVANCED JAVA", isLab: false },
  ],
  7: [
    { code: "BCS701", name: "CRYPTOGRAPHY AND NETWORK SECURITY", isLab: false },
    { code: "BCS702", name: "BIG DATA ANALYTICS", isLab: false },
    { code: "BCS703", name: "CLOUD COMPUTING AND VIRTUALIZATION", isLab: false },
    { code: "BCSL704", name: "SECURITY LABORATORY", isLab: true },
    { code: "BCS785", name: "PROJECT PHASE II", isLab: false },
  ],
  8: [
    { code: "BCS801", name: "MAJOR PROJECT", isLab: false, defaultInternal: 98, defaultExternal: 95 },
    { code: "BCS802", name: "TECHNICAL SEMINAR", isLab: false, defaultInternal: 92, defaultExternal: 0 },
    { code: "BCS803", name: "INTERNSHIP", isLab: false, defaultInternal: 95, defaultExternal: 90 },
  ],
};

const DEFAULT_STUDENT = {
  usn: "3DG22CS011",
  name: "ANWARPATEL",
  semester: "6",
  subjects: [
    { code: "BCS601", name: "CLOUD COMPUTING", internal: 37, external: 23, total: 60 },
    { code: "BCS602", name: "MACHINE LEARNING", internal: 34, external: 31, total: 65 },
    { code: "BCS685", name: "PROJECT PHASE I", internal: 96, external: 0, total: 96 },
    { code: "BCSL606", name: "MACHINE LEARNING LAB", internal: 38, external: 41, total: 79 },
    { code: "BNSK658", name: "NATIONAL SERVICE SCHEME", internal: 91, external: 0, total: 91 },
    { code: "BIKS609", name: "INDIAN KNOWLEDGE SYSTEM", internal: 73, external: 0, total: 73 },
    { code: "BAI654D", name: "INTRODUCTION TO ARTIFICIAL INTELLIGENCE", internal: 40, external: 44, total: 84 },
    { code: "BCSL657D", name: "DEVOPS", internal: 39, external: 45, total: 84 },
    { code: "BCS613D", name: "ADVANCED JAVA", internal: 37, external: 33, total: 70 },
  ],
};

export default function VTUResultPortal() {
  const [usnInput, setUsnInput] = useState("");
  const [semesterInput, setSemesterInput] = useState("6");
  const [currentResult, setCurrentResult] = useState(null);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [hideSGPA, setHideSGPA] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setError("");
    setIsEditing(false); // Reset editing mode on new search
    setHideSGPA(false); // Reset SGPA visibility on new search

    const formattedUsn = usnInput.trim().toUpperCase();

    if (!formattedUsn) {
      setError("Please enter a valid USN.");
      return;
    }

    // Check if it is the default student
    if (formattedUsn === DEFAULT_STUDENT.usn && semesterInput === DEFAULT_STUDENT.semester) {
      setCurrentResult({
        usn: DEFAULT_STUDENT.usn,
        name: DEFAULT_STUDENT.name,
        semester: DEFAULT_STUDENT.semester,
        subjects: DEFAULT_STUDENT.subjects,
        institution: "GOVERNMENT ENGINEERING COLLEGE, BIDAR",
      });
      return;
    }

    // Otherwise, generate deterministic mock data
    const rand = seededRandom(formattedUsn + semesterInput);
    const subjectsList = SEMESTER_SUBJECTS[semesterInput] || SEMESTER_SUBJECTS[6];
    
    // Generate name based on USN letters
    const names = ["ABHISHEK", "BHARATH", "CHAITRA", "DARSHAN", "DIVYA", "GURUPRASAD", "KAVYA", "MOHAMMED", "NANDEESH", "PRIYA", "RAHUL", "SANJANA", "VIJAY"];
    const lastNameIdx = Math.floor(rand() * names.length);
    const firstNameIdx = Math.floor(rand() * names.length);
    const generatedName = `${names[firstNameIdx]} ${names[lastNameIdx]} PATIL`;

    const generatedSubjects = subjectsList.map((sub) => {
      // Determine marks
      let internal = sub.defaultInternal !== undefined ? sub.defaultInternal : Math.floor(rand() * 20) + 30; // 30 to 49
      let external = sub.defaultExternal !== undefined ? sub.defaultExternal : Math.floor(rand() * 50) + 25; // 25 to 74
      
      // Labs have different ranges sometimes, make it realistic
      if (sub.isLab && sub.defaultExternal === undefined) {
        external = Math.floor(rand() * 20) + 35; // 35 to 54
      }

      const total = internal + external;
      return {
        code: sub.code,
        name: sub.name,
        internal,
        external,
        total,
      };
    });

    setCurrentResult({
      usn: formattedUsn,
      name: generatedName,
      semester: semesterInput,
      subjects: generatedSubjects,
      institution: "GOVERNMENT ENGINEERING COLLEGE, BIDAR",
    });
  };

  const getSubjectResult = (total, external) => {
    // Standard passing: Total >= 35, and if external is non-zero, external must be >= 21
    if (external === 0 && total > 50) return "P"; // Project/NSS
    return total >= 35 && (external === 0 || external >= 21) ? "P" : "F";
  };

  const calculateSGPA = (subjects) => {
    let totalCredits = 0;
    let earnedPoints = 0;

    subjects.forEach((s) => {
      // Simple credit assignment: labs 1.5, normal 3, projects 4
      const isLab = s.code && (s.code.includes("L") || s.code.includes("LAB") || s.code.includes("l"));
      const isProject = s.code && (s.code.includes("85") || s.code.includes("801"));
      const credits = isProject ? 4 : isLab ? 1.5 : 3;

      // Grade point
      let gradePoint = 0;
      if (s.total >= 90) gradePoint = 10;
      else if (s.total >= 80) gradePoint = 9;
      else if (s.total >= 70) gradePoint = 8;
      else if (s.total >= 60) gradePoint = 7;
      else if (s.total >= 50) gradePoint = 6;
      else if (s.total >= 45) gradePoint = 5;
      else if (s.total >= 40) gradePoint = 4;
      
      const passed = getSubjectResult(s.total, s.external) === "P";
      if (passed) {
        earnedPoints += gradePoint * credits;
      }
      totalCredits += credits;
    });

    if (totalCredits === 0) return "0.00";
    return (earnedPoints / totalCredits).toFixed(2);
  };

  const handleReset = () => {
    setUsnInput("");
    setSemesterInput("6");
    setCurrentResult(null);
    setError("");
    setIsEditing(false);
    setHideSGPA(false);
  };

  const handleLoadSample = () => {
    setError("");
    setUsnInput(DEFAULT_STUDENT.usn);
    setSemesterInput(DEFAULT_STUDENT.semester);
    setIsEditing(false);
    setHideSGPA(false);
    setCurrentResult({
      usn: DEFAULT_STUDENT.usn,
      name: DEFAULT_STUDENT.name,
      semester: DEFAULT_STUDENT.semester,
      subjects: DEFAULT_STUDENT.subjects,
      institution: "GOVERNMENT ENGINEERING COLLEGE, BIDAR",
    });
  };

  const handleMetaChange = (field, value) => {
    if (!currentResult) return;
    setCurrentResult({
      ...currentResult,
      [field]: value,
    });
  };

  const handleSubjectChange = (idx, field, value) => {
    if (!currentResult) return;
    const updatedSubjects = [...currentResult.subjects];
    let parsedVal = value;
    if (field === "internal" || field === "external") {
      parsedVal = parseInt(value) || 0;
    }
    updatedSubjects[idx] = {
      ...updatedSubjects[idx],
      [field]: parsedVal,
    };
    if (field === "internal" || field === "external") {
      updatedSubjects[idx].total = (updatedSubjects[idx].internal || 0) + (updatedSubjects[idx].external || 0);
    }
    setCurrentResult({
      ...currentResult,
      subjects: updatedSubjects,
    });
  };

  const addSubjectRow = () => {
    if (!currentResult) return;
    const newSubjects = [
      ...currentResult.subjects,
      { code: "", name: "", internal: 0, external: 0, total: 0 }
    ];
    setCurrentResult({
      ...currentResult,
      subjects: newSubjects,
    });
  };

  const removeSubjectRow = (idx) => {
    if (!currentResult || currentResult.subjects.length <= 1) return;
    const newSubjects = currentResult.subjects.filter((_, i) => i !== idx);
    setCurrentResult({
      ...currentResult,
      subjects: newSubjects,
    });
  };

  const handlePrint = () => {
    if (!currentResult) return;

    const tableRows = currentResult.subjects
      .map(
        (s) => `
        <tr>
          <td>${s.code.toUpperCase()}</td>
          <td style="text-align: left; padding-left: 10px;">${s.name.toUpperCase()}</td>
          <td>${s.internal}</td>
          <td>${s.external}</td>
          <td>${s.total}</td>
          <td style="font-weight: bold; color: ${getSubjectResult(s.total, s.external) === "P" ? "green" : "red"}">
            ${getSubjectResult(s.total, s.external)}
          </td>
        </tr>
      `
      )
      .join("");

    const sgpa = calculateSGPA(currentResult.subjects);

    // Conditional SGPA HTML based on hideSGPA setting
    const sgpaHtml = !hideSGPA 
      ? `
        <div style="margin-top: 20px; overflow: hidden;">
          <div class="sgpa-badge">
            Semester SGPA: ${sgpa}
          </div>
        </div>
      `
      : "";

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>VTU Provisional Results - ${currentResult.usn}</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; margin: 40px; color: #333; line-height: 1.5; }
          .header-container { display: flex; align-items: center; justify-content: center; margin-bottom: 25px; border-bottom: 3px double #1e3a8a; padding-bottom: 15px; }
          .logo { height: 80px; width: auto; margin-right: 20px; }
          .header-text { text-align: center; }
          .header-text h1 { font-size: 20px; margin: 0; color: #1e3a8a; font-weight: bold; }
          .header-text h2 { font-size: 14px; margin: 5px 0 0 0; color: #4b5563; }
          .header-text h3 { font-size: 12px; margin: 5px 0 0 0; color: #1f2937; }
          
          .info-table { width: 100%; margin-bottom: 25px; border-collapse: collapse; }
          .info-table td { padding: 6px 8px; border: none; font-size: 13px; }
          .info-table td.label { font-weight: bold; color: #4b5563; width: 18%; }
          .info-table td.value { border-bottom: 1px dotted #9ca3af; text-transform: uppercase; font-weight: 600; }

          .results-table { width: 100%; border-collapse: collapse; margin-top: 15px; }
          .results-table th, .results-table td { border: 1px solid #1f2937; padding: 10px 8px; text-align: center; font-size: 12px; }
          .results-table th { background: #f3f4f6; color: #1e3a8a; font-weight: bold; font-size: 12px; text-transform: uppercase; }
          
          .footer-section { margin-top: 30px; font-size: 11px; }
          .abbrev-card { border: 1px solid #d1d5db; padding: 10px; background: #f9fafb; border-radius: 4px; margin-bottom: 20px; }
          .sgpa-badge { float: right; font-size: 14px; font-weight: bold; border: 2px solid #1e3a8a; padding: 5px 15px; background: #eff6ff; color: #1e3a8a; border-radius: 4px; }
          
          .notes { font-size: 11px; color: #4b5563; line-height: 1.6; margin-top: 20px; }
          .signature-block { margin-top: 40px; text-align: right; font-weight: bold; font-size: 12px; line-height: 1.6; }
          
          .no-print { display: flex; gap: 10px; justify-content: center; margin-bottom: 30px; }
          .btn { background: #2563eb; color: white; padding: 10px 20px; border-radius: 6px; cursor: pointer; border: none; font-weight: 600; }
          .btn-danger { background: #btn-danger; }
          
          @media print {
            .no-print { display: none !important; }
            body { margin: 20px; }
          }
        </style>
      </head>
      <body>
        <div class="no-print">
          <button class="btn" onclick="window.print()">🖨️ Print / Save as PDF</button>
          <button class="btn btn-danger" onclick="window.close()">❌ Close</button>
        </div>

        <div class="header-container">
          <img src="/vtu-logo.png" alt="VTU Logo" class="logo" onerror="this.style.display='none'" />
          <div class="header-text">
            <h1>VISVESVARAYA TECHNOLOGICAL UNIVERSITY, BELAGAVI</h1>
            <h2>ವಿಶ್ವೇಶ್ವರಯ್ಯ ತಾಂತ್ರಿಕ ವಿಶ್ವವಿದ್ಯಾಲಯ, ಬೆಳಗಾವಿ</h2>
            <h3>PROVISIONAL RESULT SHEET OF UG/PG June / July-2025 EXAMINATION</h3>
          </div>
        </div>

        <table class="info-table">
          <tr>
            <td class="label">Student Name:</td>
            <td class="value">${currentResult.name}</td>
            <td class="label" style="padding-left: 20px;">USN:</td>
            <td class="value">${currentResult.usn}</td>
          </tr>
          <tr>
            <td class="label">Semester:</td>
            <td class="value">${currentResult.semester}</td>
            <td class="label" style="padding-left: 20px;">Institution:</td>
            <td class="value">${currentResult.institution}</td>
          </tr>
        </table>

        <table class="results-table">
          <thead>
            <tr>
              <th style="width: 15%;">Subject Code</th>
              <th style="width: 45%;">Subject Title</th>
              <th style="width: 10%;">Internal</th>
              <th style="width: 10%;">External</th>
              <th style="width: 10%;">Total Marks</th>
              <th style="width: 10%;">Result</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>

        ${sgpaHtml}

        <div class="footer-section">
          <div class="abbrev-card">
            <strong>Nomenclature / Abbreviations:</strong><br/>
            P: PASS &nbsp;&nbsp;|&nbsp;&nbsp; F: FAIL &nbsp;&nbsp;|&nbsp;&nbsp; A: ABSENT &nbsp;&nbsp;|&nbsp;&nbsp; W: WITHHELD &nbsp;&nbsp;|&nbsp;&nbsp; NE: NOT ELIGIBLE
          </div>
          
          <div class="notes">
            <strong>Disclaimer / Note:</strong><br/>
            1. The results published on the website are provisional. VTU is not responsible for any inadvertent error that may have crept into the results published on the net.<br/>
            2. The provisional results are published just for immediate information to the candidates. Official ledger copy will be sent to the respective college shortly.<br/>
            3. For any correction in spelling, credits, or missing marks, please contact the college principal within 7 days of result declaration.
          </div>
        </div>

        <div class="signature-block">
          ಕುಲಸಚಿವರು (ಮೌಲ್ಯಮಾಪನ)<br/>
          REGISTRAR (EVALUATION)<br/>
          ಸಹಿ/- Sd/-
        </div>
      </body>
      </html>
    `;

    const printWindow = window.open("", "_blank");
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
  };

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-indigo-50/30 text-gray-900">
      <div className="max-w-4xl mx-auto">
        
        {/* Portal Header */}
        <div className="text-center mb-10 text-slate-800">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            VTU Examination Results Portal
          </h1>
          <p className="mt-3 text-lg text-slate-650 max-w-2xl mx-auto">
            Provisional Results of Undergraduate/Postgraduate Examinations.
          </p>
        </div>

        {/* Search Panel Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-8 mb-8 transition-all">
          <h2 className="text-xl font-bold text-slate-855 mb-6 flex items-center gap-2">
            <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
            Provisional Result Lookup
          </h2>

          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div>
              <label htmlFor="usn" className="block text-sm font-semibold text-slate-700 mb-2">
                University Seat Number (USN)
              </label>
              <input
                type="text"
                id="usn"
                value={usnInput}
                onChange={(e) => setUsnInput(e.target.value)}
                placeholder="e.g. 3DG22CS011"
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-800 font-semibold tracking-wider placeholder-slate-400 transition-all uppercase"
                required
              />
            </div>

            <div>
              <label htmlFor="semester" className="block text-sm font-semibold text-slate-700 mb-2">
                Semester
              </label>
              <select
                id="semester"
                value={semesterInput}
                onChange={(e) => setSemesterInput(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-800 font-medium transition-all"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <option key={num} value={num.toString()}>
                    Semester {num}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="flex-1 min-w-[130px] bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer text-center text-sm"
              >
                Search Result
              </button>
              <button
                type="button"
                onClick={handleLoadSample}
                className="flex-1 min-w-[130px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold py-3 px-6 rounded-lg border border-indigo-100 transition-all cursor-pointer text-center text-sm"
              >
                Load Sample Data
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-3 rounded-lg border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-all cursor-pointer text-sm"
              >
                Clear
              </button>
            </div>
          </form>

          {error && <p className="mt-4 text-sm font-semibold text-red-650">{error}</p>}

          <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-fadeIn">
            <div className="text-xs text-slate-500 flex items-center gap-1.5 max-w-xl">
              <svg className="w-4 h-4 text-blue-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Tip: Enter USN <strong>3DG22CS011</strong> &amp; Semester <strong>6</strong> to load Anwar Patel's record. Solve the CAPTCHA on the official portal to fetch your actual results and then input them using <strong>Edit Mode</strong>.</span>
            </div>
            
            <a
              href="https://results.vtu.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold px-4 py-2.5 rounded-xl text-xs border border-blue-200/50 transition-all cursor-pointer shrink-0"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Open VTU Results Portal
            </a>
          </div>
        </div>

        {/* Results Sheet View */}
        {currentResult && (
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 overflow-hidden transition-all duration-300 animate-fadeIn">
            
            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-slate-100 mb-8 gap-4">
              <h3 className="text-lg font-bold text-slate-800">
                {isEditing ? "Editing provisional results..." : "Result Sheet Preview"}
              </h3>
              
              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-semibold shadow-md hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer text-sm ${
                    isEditing
                      ? "bg-blue-600 hover:bg-blue-705 text-white"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-705 border border-slate-200"
                  }`}
                >
                  {isEditing ? (
                    <>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      Save Changes
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                      Edit Results
                    </>
                  )}
                </button>
                
                <button
                  onClick={handlePrint}
                  disabled={isEditing}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-2 text-white px-5 py-2.5 rounded-lg font-semibold shadow-md hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer text-sm ${
                    isEditing
                      ? "bg-slate-300 text-slate-500 cursor-not-allowed opacity-50 shadow-none hover:shadow-none active:scale-100"
                      : "bg-emerald-600 hover:bg-emerald-700"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Print / Download PDF
                </button>
              </div>
            </div>

            {/* Simulated Printed Document */}
            <div className="p-6 md:p-10 border border-slate-200 rounded-xl bg-slate-50/50 shadow-inner">
              <div className="text-center mb-8 border-b-2 border-slate-300 pb-5">
                <img
                  src="/vtu-logo.png"
                  alt="VTU Logo"
                  className="h-16 w-16 mx-auto mb-3 object-contain"
                  onError={(e) => (e.target.style.display = "none")}
                />
                <h2 className="text-xl font-bold text-blue-900 leading-tight">
                  VISVESVARAYA TECHNOLOGICAL UNIVERSITY, BELAGAVI
                </h2>
                <p className="text-xs font-semibold text-slate-655 mt-1">
                  ವಿಶ್ವೇಶ್ವರಯ್ಯ ತಾಂತ್ರಿಕ ವಿಶ್ವವಿದ್ಯಾಲಯ, ಬೆಳಗಾವಿ
                </p>
                <p className="text-sm font-bold text-slate-850 mt-2 tracking-wide underline">
                  PROVISIONAL RESULTS OF UG/PG June / July-2025 EXAMINATION
                </p>
              </div>

              {/* Student Meta Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6 text-sm mb-6 border-b border-slate-200 pb-5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Student Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={currentResult.name}
                      onChange={(e) => handleMetaChange("name", e.target.value)}
                      className="w-full border-b-2 border-blue-500 focus:border-blue-750 outline-none pb-1 font-bold text-slate-800 uppercase bg-white px-2 py-1 rounded"
                    />
                  ) : (
                    <strong className="text-slate-800 text-base block pl-1">{currentResult.name}</strong>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">University Seat Number (USN)</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={currentResult.usn}
                      onChange={(e) => handleMetaChange("usn", e.target.value)}
                      className="w-full border-b-2 border-blue-500 focus:border-blue-755 outline-none pb-1 font-bold text-slate-800 uppercase tracking-wider bg-white px-2 py-1 rounded"
                    />
                  ) : (
                    <strong className="text-slate-800 text-base block pl-1">{currentResult.usn}</strong>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Semester</label>
                  {isEditing ? (
                    <select
                      value={currentResult.semester}
                      onChange={(e) => handleMetaChange("semester", e.target.value)}
                      className="w-full border-b-2 border-blue-500 focus:border-blue-755 outline-none pb-1 font-bold text-slate-800 bg-white px-2 py-1 rounded"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                        <option key={sem} value={sem.toString()}>
                          Semester {sem}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <strong className="text-slate-800 block pl-1">{currentResult.semester}</strong>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Institution</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={currentResult.institution}
                      onChange={(e) => handleMetaChange("institution", e.target.value)}
                      className="w-full border-b-2 border-blue-500 focus:border-blue-755 outline-none pb-1 font-bold text-slate-800 uppercase bg-white px-2 py-1 rounded"
                    />
                  ) : (
                    <strong className="text-slate-800 block pl-1">{currentResult.institution}</strong>
                  )}
                </div>
              </div>

              {/* Results Table */}
              <div className="overflow-x-auto rounded-lg border border-slate-350 bg-white">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-blue-900 border-b border-slate-355 text-xs uppercase font-bold tracking-wider">
                      <th className="p-3 text-center border-r border-slate-300 w-28">Subject Code</th>
                      <th className="p-3 text-left border-r border-slate-300">Subject Title</th>
                      <th className="p-3 text-center border-r border-slate-300 w-24">Internal</th>
                      <th className="p-3 text-center border-r border-slate-300 w-24">External</th>
                      <th className="p-3 text-center border-r border-slate-300 w-20">Total</th>
                      <th className="p-3 text-center w-20">Result</th>
                      {isEditing && <th className="p-3 text-center w-16">Action</th>}
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {currentResult.subjects.map((sub, i) => {
                      const result = getSubjectResult(sub.total, sub.external);
                      return (
                        <tr
                          key={i}
                          className={`border-b border-slate-200 last:border-0 ${
                            i % 2 === 0 ? "bg-white" : "bg-slate-50/60"
                          }`}
                        >
                          {/* Subject Code */}
                          <td className="p-2 border-r border-slate-200">
                            {isEditing ? (
                              <input
                                type="text"
                                value={sub.code}
                                onChange={(e) => handleSubjectChange(i, "code", e.target.value)}
                                className="w-full px-2 py-1 border border-slate-300 rounded text-xs font-mono uppercase text-center font-bold focus:border-blue-500 focus:outline-none"
                                required
                              />
                            ) : (
                              <span className="block text-center font-mono text-xs font-semibold">{sub.code}</span>
                            )}
                          </td>
                          
                          {/* Subject Name */}
                          <td className="p-2 border-r border-slate-200">
                            {isEditing ? (
                              <input
                                type="text"
                                value={sub.name}
                                onChange={(e) => handleSubjectChange(i, "name", e.target.value)}
                                className="w-full px-2 py-1 border border-slate-300 rounded text-xs font-bold focus:border-blue-500 focus:outline-none uppercase"
                                required
                              />
                            ) : (
                              <span className="block text-left font-medium max-w-[360px] truncate">{sub.name}</span>
                            )}
                          </td>
                          
                          {/* Internals */}
                          <td className="p-2 text-center border-r border-slate-200">
                            {isEditing ? (
                              <input
                                type="number"
                                value={sub.internal}
                                onChange={(e) => handleSubjectChange(i, "internal", e.target.value)}
                                className="w-20 px-2 py-1 border border-slate-300 rounded text-xs text-center font-semibold focus:border-blue-500 focus:outline-none"
                                min="0"
                                max="100"
                                required
                              />
                            ) : (
                              sub.internal
                            )}
                          </td>
                          
                          {/* Externals */}
                          <td className="p-2 text-center border-r border-slate-200">
                            {isEditing ? (
                              <input
                                type="number"
                                value={sub.external}
                                onChange={(e) => handleSubjectChange(i, "external", e.target.value)}
                                className="w-20 px-2 py-1 border border-slate-300 rounded text-xs text-center font-semibold focus:border-blue-500 focus:outline-none"
                                min="0"
                                max="100"
                                required
                              />
                            ) : (
                              sub.external
                            )}
                          </td>
                          
                          {/* Total */}
                          <td className="p-3 text-center border-r border-slate-200 font-bold text-slate-800 bg-slate-50/30">
                            {sub.total}
                          </td>
                          
                          {/* Result */}
                          <td
                            className={`p-3 text-center font-bold ${
                              result === "P" ? "text-emerald-600" : "text-rose-600"
                            }`}
                          >
                            {result}
                          </td>

                          {/* Action Column */}
                          {isEditing && (
                            <td className="p-2 text-center">
                              <button
                                type="button"
                                onClick={() => removeSubjectRow(i)}
                                disabled={currentResult.subjects.length <= 1}
                                className="text-rose-600 hover:text-rose-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer p-1 transition-all"
                                title="Delete Subject"
                              >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Add row and toggle buttons during edit mode */}
              {isEditing && (
                <div className="mt-4 flex flex-wrap justify-between items-center gap-3">
                  <button
                    type="button"
                    onClick={addSubjectRow}
                    className="flex items-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border border-blue-200/50"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                    </svg>
                    + Add Subject Row
                  </button>

                  <button
                    type="button"
                    onClick={() => setHideSGPA(!hideSGPA)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                      hideSGPA
                        ? "bg-amber-50 text-amber-700 border-amber-250 hover:bg-amber-100"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {hideSGPA ? (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        Show SGPA/CGPA
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                        Hide SGPA/CGPA
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* SGPA Badge and Abbreviations info */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-6 gap-4 border-t border-slate-200 pt-5 font-medium">
                <div className="text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">Nomenclature:</span> P → Pass | F → Fail | A → Absent | W → Withheld
                </div>
                
                {hideSGPA ? (
                  isEditing && (
                    <div className="bg-amber-50/50 border border-amber-250/50 text-amber-700 rounded-lg px-4 py-2 flex items-center gap-2 text-xs font-bold">
                      <svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                      SGPA is hidden from final print
                    </div>
                  )
                ) : (
                  <div className="bg-blue-50 border border-blue-200 text-blue-900 rounded-lg px-4 py-2 flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Semester SGPA:</span>
                    <span className="text-lg font-black">{calculateSGPA(currentResult.subjects)}</span>
                  </div>
                )}
              </div>

              <div className="mt-8 text-right text-xs font-bold text-slate-700 leading-tight">
                <p>REGISTRAR (EVALUATION)</p>
                <p className="mt-1 text-slate-500">VISVESVARAYA TECHNOLOGICAL UNIVERSITY</p>
                <p className="mt-3 text-indigo-600 font-mono text-sm tracking-wider">Sd/-</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
