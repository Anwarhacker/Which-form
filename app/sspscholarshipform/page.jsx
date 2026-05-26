"use client";

import React, { useState } from "react";

export default function SSPScholarshipForm() {
  const [formData, setFormData] = useState({
    studentName: "",
    fatherName: "",
    studentAadhaar: "",
    parentAadhaar: "",
    incomeCertificateNo: "",
    casteCertificateNo: "",
    religion: "",
    caste: "",
    collegeName: "",
    course: "BE",
    yearOfStudy: "1st Year",
    hostelStatus: "Day Scholar",
    familyIncome: "",
    familyIncomeWords: "",
    place: "Bidar",
    date: new Date().toISOString().split("T")[0],
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLoadSample = () => {
    setFormData({
      studentName: "ANWAR PATEL",
      fatherName: "KHASIM PATIL",
      studentAadhaar: "4820 1829 3821",
      parentAadhaar: "3891 0281 9283",
      incomeCertificateNo: "RD0038920192831",
      casteCertificateNo: "RD0028192837162",
      religion: "Muslim",
      caste: "Pinjara (Category IIB)",
      collegeName: "Government Engineering College, Bidar",
      course: "BE - Computer Science & Engineering",
      yearOfStudy: "3rd Year (6th Sem)",
      hostelStatus: "Day Scholar",
      familyIncome: "95000",
      familyIncomeWords: "Ninety Five Thousand Only",
      place: "Bidar",
      date: new Date().toISOString().split("T")[0],
    });
  };

  const handleReset = () => {
    setFormData({
      studentName: "",
      fatherName: "",
      studentAadhaar: "",
      parentAadhaar: "",
      incomeCertificateNo: "",
      casteCertificateNo: "",
      religion: "",
      caste: "",
      collegeName: "",
      course: "BE",
      yearOfStudy: "1st Year",
      hostelStatus: "Day Scholar",
      familyIncome: "",
      familyIncomeWords: "",
      place: "Bidar",
      date: new Date().toISOString().split("T")[0],
    });
  };

  const downloadPDF = () => {
    const printWindow = window.open("", "_blank");

    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>SSP Scholarship Self-Declaration Undertaking</title>
      <style>
        @media print {
          body { margin: 0; }
          .no-print { display: none !important; }
        }
        body {
          font-family: 'Times New Roman', Times, serif;
          font-size: 14px;
          line-height: 1.6;
          margin: 40px 50px;
          color: #000;
        }
        .header-container {
          text-align: center;
          border-bottom: 2px solid #000;
          padding-bottom: 12px;
          margin-bottom: 30px;
        }
        .govt-title {
          font-size: 16px;
          font-weight: bold;
          text-transform: uppercase;
        }
        .portal-title {
          font-size: 15px;
          font-weight: bold;
          margin-top: 4px;
        }
        .doc-title {
          font-size: 14px;
          font-weight: bold;
          margin-top: 8px;
          text-decoration: underline;
          text-transform: uppercase;
        }
        .declaration-body {
          text-align: justify;
          margin-bottom: 30px;
        }
        .field {
          border-bottom: 1px solid #000;
          padding: 0 4px;
          display: inline-block;
          font-weight: bold;
          text-transform: uppercase;
        }
        .conditions-list {
          margin: 20px 0;
          padding-left: 20px;
        }
        .conditions-list li {
          margin-bottom: 12px;
          text-align: justify;
        }
        .footer-details {
          margin-top: 40px;
          display: flex;
          justify-content: space-between;
        }
        .sign-block {
          text-align: center;
          width: 220px;
        }
        .sign-line {
          border-top: 1px solid #000;
          margin-top: 45px;
          font-weight: bold;
          font-size: 12px;
        }
        .print-btn {
          background: #d97706;
          color: white;
          padding: 8px 16px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 14px;
          margin: 10px;
        }
        .print-btn:hover {
          background: #b45309;
        }
      </style>
    </head>
    <body>
      <div class="no-print" style="text-align: center; margin-bottom: 20px;">
        <button class="print-btn" onclick="window.print()">🖨️ Print / Save as PDF</button>
        <button class="print-btn" onclick="window.close()" style="background: #dc2626;">❌ Close</button>
      </div>

      <div class="header-container">
        <div class="govt-title">GOVERNMENT OF KARNATAKA</div>
        <div class="portal-title">STATE SCHOLARSHIP PORTAL (SSP) - POST-MATRIC</div>
        <div class="doc-title">Self-Declaration Undertaking by Student and Parent</div>
      </div>

      <div class="declaration-body">
        I, Sri / Kumari <span class="field" style="min-width: 200px;">${formData.studentName}</span>, 
        aged about <span class="field" style="min-width: 35px; text-align:center;">${formData.hostelStatus === "Hosteller" ? "Hosteller" : "Day Scholar"}</span> student, 
        bearing Aadhaar Number <span class="field" style="min-width: 130px; text-align:center;">${formData.studentAadhaar || "_________________"}</span>, 
        residing at college bonafide status of <span class="field" style="min-width: 280px;">${formData.collegeName}</span>, 
        pursuing <span class="field" style="min-width: 120px;">${formData.course}</span>, 
        year of study <span class="field" style="min-width: 80px; text-align:center;">${formData.yearOfStudy}</span>, 
        along with my parent / guardian Sri / Smt <span class="field" style="min-width: 200px;">${formData.fatherName}</span>, 
        bearing Aadhaar Number <span class="field" style="min-width: 130px; text-align:center;">${formData.parentAadhaar || "_________________"}</span>, 
        hereby jointly declare and undertake the following:
      </div>

      <ol class="conditions-list">
        <li>I declare that I belong to the <span class="field" style="min-width: 100px; text-align:center;">${formData.religion}</span> Religion and <span class="field" style="min-width: 180px; text-align:center;">${formData.caste}</span> Caste/Category.</li>
        <li>My family's total annual income from all sources is Rs. <span class="field" style="min-width: 80px; text-align:center;">${formData.familyIncome}</span>/- (Rupees <span class="field" style="min-width: 250px;">${formData.familyIncomeWords}</span> Only) as per the Income Certificate issued by the Revenue Department under Certificate Number <span class="field" style="min-width: 150px; text-align:center;">${formData.incomeCertificateNo}</span>.</li>
        <li>My Caste Certificate Number issued by the Revenue Department is <span class="field" style="min-width: 150px; text-align:center;">${formData.casteCertificateNo || "N/A"}</span>.</li>
        <li>I declare that I am studying as a <span class="field" style="min-width: 100px; text-align:center;">${formData.hostelStatus}</span> for the current academic session. All hostel registration details provided on the SSP portal are true to the best of my knowledge (applicable if Hosteller).</li>
        <li>I declare that I have not applied for or received any other government scholarship or concession for the same course of study during the current academic year.</li>
        <li>We agree that if any information provided in this undertaking is found to be false or fabricated, the government has the complete right to recover the disbursed scholarship amount and initiate appropriate legal proceedings against us.</li>
      </ol>

      <div style="margin-top: 40px;">
        Date: <strong>${formData.date}</strong><br/>
        Place: <strong>${formData.place}</strong>
      </div>

      <div class="footer-details">
        <div class="sign-block">
          <div class="sign-line">Signature of the Parent/Guardian</div>
        </div>
        <div class="sign-block">
          <div class="sign-line">Signature of the Student / Applicant</div>
        </div>
      </div>
    </body>
    </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
  };

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-amber-50/20 text-gray-900">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl border border-slate-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-amber-600 px-8 py-6 text-white text-center">
          <h1 className="text-2xl font-bold tracking-wide">SSP SCHOLARSHIP SELF-DECLARATION</h1>
          <p className="text-amber-100 text-sm mt-1">Undertaking for Post-Matric Scholarship portal upload</p>
        </div>

        {/* Form Container */}
        <div className="p-8">
          <div className="space-y-8">
            
            {/* Section 1: Basic Profiles */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-amber-600 rounded-full"></span>
                1. Student &amp; Parent Identity
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Student Full Name</label>
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleInputChange}
                    placeholder="Enter student's name"
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Father's/Guardian Name</label>
                  <input
                    type="text"
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleInputChange}
                    placeholder="Enter parent's name"
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Student Aadhaar Number</label>
                  <input
                    type="text"
                    name="studentAadhaar"
                    value={formData.studentAadhaar}
                    onChange={handleInputChange}
                    placeholder="12-digit Aadhaar number"
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Parent Aadhaar Number</label>
                  <input
                    type="text"
                    name="parentAadhaar"
                    value={formData.parentAadhaar}
                    onChange={handleInputChange}
                    placeholder="12-digit Aadhaar number"
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Caste & Revenue Info */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-amber-600 rounded-full"></span>
                2. Revenue Certificate Details
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Income Certificate RD Number</label>
                  <input
                    type="text"
                    name="incomeCertificateNo"
                    value={formData.incomeCertificateNo}
                    onChange={handleInputChange}
                    placeholder="e.g. RD0038920192831"
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Caste Certificate RD Number</label>
                  <input
                    type="text"
                    name="casteCertificateNo"
                    value={formData.casteCertificateNo}
                    onChange={handleInputChange}
                    placeholder="e.g. RD0028192837162"
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Religion</label>
                  <input
                    type="text"
                    name="religion"
                    value={formData.religion}
                    onChange={handleInputChange}
                    placeholder="e.g. Hindu / Muslim / Christian"
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Caste &amp; Category</label>
                  <input
                    type="text"
                    name="caste"
                    value={formData.caste}
                    onChange={handleInputChange}
                    placeholder="e.g. Pinjara (Category IIB)"
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Annual Family Income (Rs.)</label>
                  <input
                    type="number"
                    name="familyIncome"
                    value={formData.familyIncome}
                    onChange={handleInputChange}
                    placeholder="e.g. 95000"
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Family Income in Words</label>
                  <input
                    type="text"
                    name="familyIncomeWords"
                    value={formData.familyIncomeWords}
                    onChange={handleInputChange}
                    placeholder="e.g. Ninety Five Thousand Only"
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Academic Information */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-amber-600 rounded-full"></span>
                3. Academic Status &amp; Hostel Info
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">College Name</label>
                  <input
                    type="text"
                    name="collegeName"
                    value={formData.collegeName}
                    onChange={handleInputChange}
                    placeholder="Institution name"
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Course &amp; Branch</label>
                  <input
                    type="text"
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    placeholder="e.g. BE - Computer Science"
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Year of Study</label>
                  <select
                    name="yearOfStudy"
                    value={formData.yearOfStudy}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800 bg-white"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year (6th Sem)">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Residential Status</label>
                  <select
                    name="hostelStatus"
                    value={formData.hostelStatus}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800 bg-white"
                  >
                    <option value="Day Scholar">Day Scholar</option>
                    <option value="Hosteller">Hosteller</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Notary / Declared Place</label>
                  <input
                    type="text"
                    name="place"
                    value={formData.place}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-amber-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Action buttons */}
          <div className="mt-10 border-t border-slate-100 pt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={handleLoadSample}
              className="px-5 py-2.5 rounded-lg bg-amber-50 border border-amber-100 text-amber-700 font-bold hover:bg-amber-100 transition-all cursor-pointer text-sm"
            >
              Load Sample Data
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-all cursor-pointer text-sm"
            >
              Reset Form
            </button>
            <button
              onClick={downloadPDF}
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-6 py-2.5 rounded-lg shadow-md hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer text-sm flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print Undertaking
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
