"use client";

import React, { useState } from "react";

export default function ParentDeclarationForm() {
  const [formData, setFormData] = useState({
    parentName: "",
    relation: "Father",
    guardianOf: "",
    aadhaar: "",
    parentAddress: "",
    studentName: "",
    incomeLimit: "8,00,000",
    date: new Date().toISOString().split("T")[0],
    place: "Bidar",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLoadSample = () => {
    setFormData({
      parentName: "KHASIM PATIL",
      relation: "Father",
      guardianOf: "RAHEMAN SAB",
      aadhaar: "3891 0281 9283",
      parentAddress: "H.No. 4-12-85/A, Gumpa Road, Bidar - 585403",
      studentName: "ANWAR PATEL",
      incomeLimit: "3,20,000",
      date: new Date().toISOString().split("T")[0],
      place: "Bidar",
    });
  };

  const downloadPDF = () => {
    const printWindow = window.open("", "_blank");

    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Parent Self-Declaration Form - KMDC</title>
      <style>
        @media print {
          body { margin: 0; }
          .no-print { display: none !important; }
        }
        body {
          font-family: 'Segoe UI', Arial, sans-serif;
          font-size: 14px;
          line-height: 1.6;
          margin: 40px 50px;
          color: #000;
        }
        .header {
          text-align: center;
          font-size: 16px;
          font-weight: bold;
          margin-bottom: 30px;
          text-transform: uppercase;
          border-bottom: 2px solid #000;
          padding-bottom: 10px;
        }
        .content {
          text-align: justify;
          margin-bottom: 40px;
        }
        .field {
          border-bottom: 1px dotted #000;
          padding: 0 5px;
          display: inline-block;
          text-transform: uppercase;
          font-weight: bold;
        }
        .footer-signs {
          margin-top: 80px;
          display: flex;
          justify-content: space-between;
        }
        .signature-block {
          text-align: center;
          width: 240px;
        }
        .signature-line {
          border-top: 1px solid #000;
          margin-top: 40px;
          font-weight: bold;
          font-size: 12px;
        }
        .print-btn {
          background: #1e40af;
          color: white;
          padding: 8px 16px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 14px;
          margin: 10px;
        }
        .print-btn:hover {
          background: #1e3a8a;
        }
      </style>
    </head>
    <body>
      <div class="no-print" style="text-align: center; margin-bottom: 20px;">
        <button class="print-btn" onclick="window.print()">🖨️ Print / Save as PDF</button>
        <button class="print-btn" onclick="window.close()" style="background: #dc2626;">❌ Close</button>
      </div>

      <div class="header">
        KARNATAKA MINORITIES DEVELOPMENT CORPORATION LTD. (KMDC)<br/>
        <span style="font-size: 13px; font-weight: normal; text-transform: none;">(A Government of Karnataka Undertaking)</span><br/>
        <span style="font-size: 15px; display: block; margin-top: 10px;">PARENT/GUARDIAN SELF-DECLARATION FORM</span>
      </div>

      <div class="content">
        I, Mr./Mrs./Ms. <span class="field" style="min-width: 250px;">${formData.parentName}</span>, 
        aged about <span class="field" style="min-width: 40px; text-align:center;">52</span> years, 
        Son / Wife / Daughter of Mr. <span class="field" style="min-width: 220px;">${formData.guardianOf}</span>, 
        residing at <span class="field" style="min-width: 320px;">${formData.parentAddress}</span>, 
        bearing Aadhaar Number <span class="field" style="min-width: 140px; text-align:center;">${formData.aadhaar}</span>, 
        do hereby solemnly declare and state as follows:<br/><br/>

        1. I am the parent / guardian (Guarantor) of the beneficiary student, <span class="field" style="min-width: 220px;">${formData.studentName}</span>, 
        who has applied for the ARIVU Education Loan scheme of the Corporation.<br/><br/>

        2. I declare that my annual family income from all sources does not exceed Rs. <span class="field" style="min-width: 100px; text-align:center;">${formData.incomeLimit}</span> /- 
        (Rupees Eight Lakhs per annum).<br/><br/>

        3. I hereby guarantee and undertake that the loan amount availed by my ward, along with the service charges/interest applicable, will be repaid by me or my ward according to the prescribed repayment schedule of the Corporation. In case of default, the Corporation is authorized to initiate legal actions against me.<br/><br/>

        4. The statements made above are true and correct to the best of my knowledge and belief.
      </div>

      <div style="margin-top: 40px;">
        Date: <strong>${formData.date}</strong><br/>
        Place: <strong>${formData.place}</strong>
      </div>

      <div class="footer-signs">
        <div class="signature-block" style="text-align: left; width: 180px;">
          Witnesses:<br/><br/>
          1. ___________________<br/><br/>
          2. ___________________
        </div>
        <div class="signature-block">
          <div class="signature-line">Signature of Parent / Guardian<br/>(Guarantor / Indemnifier)</div>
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
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-teal-50/20 text-gray-900">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl border border-slate-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-teal-600 px-8 py-6 text-white text-center">
          <h1 className="text-2xl font-bold tracking-wide">PARENT / GUARDIAN DECLARATION</h1>
          <p className="text-teal-100 text-sm mt-1">KMDC ARIVU Education Loan Scheme (Guarantor Verification)</p>
        </div>

        {/* Form Container */}
        <div className="p-8">
          <div className="space-y-8">
            
            {/* Section 1: Parent Info */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-teal-600 rounded-full"></span>
                1. Parent / Guardian Details
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Parent/Guardian Full Name</label>
                  <input
                    type="text"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleInputChange}
                    placeholder="Enter parent/guardian full name"
                    className="w-full border-b-2 border-slate-200 focus:border-teal-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Guarantor's Parent / Spouse Name</label>
                  <input
                    type="text"
                    name="guardianOf"
                    value={formData.guardianOf}
                    onChange={handleInputChange}
                    placeholder="Enter father or husband name"
                    className="w-full border-b-2 border-slate-200 focus:border-teal-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Parent Aadhaar Number</label>
                  <input
                    type="text"
                    name="aadhaar"
                    value={formData.aadhaar}
                    onChange={handleInputChange}
                    placeholder="12-digit Aadhaar number"
                    className="w-full border-b-2 border-slate-200 focus:border-teal-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Annual Family Income Limit (Rs.)</label>
                  <input
                    type="text"
                    name="incomeLimit"
                    value={formData.incomeLimit}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-teal-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div className="col-span-1 md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Residential Address</label>
                  <input
                    type="text"
                    name="parentAddress"
                    value={formData.parentAddress}
                    onChange={handleInputChange}
                    placeholder="Complete address with PIN code"
                    className="w-full border-b-2 border-slate-200 focus:border-teal-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Student relation info */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-teal-600 rounded-full"></span>
                2. Beneficiary (Student) Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Student Full Name</label>
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleInputChange}
                    placeholder="Enter student's full name"
                    className="w-full border-b-2 border-slate-200 focus:border-teal-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Relationship to Student</label>
                  <select
                    name="relation"
                    value={formData.relation}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-teal-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  >
                    <option value="Father">Father</option>
                    <option value="Mother">Mother</option>
                    <option value="Guardian">Guardian</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 3: Date & Place */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-teal-600 rounded-full"></span>
                3. Date & Place
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-teal-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Place</label>
                  <input
                    type="text"
                    name="place"
                    value={formData.place}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-teal-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Action buttons */}
          <div className="mt-10 border-t border-slate-100 pt-6 flex flex-wrap justify-end gap-3">
            <button
              onClick={handleLoadSample}
              className="px-5 py-2.5 rounded-lg bg-teal-50 border border-teal-150 text-teal-700 font-bold hover:bg-teal-100 transition-all cursor-pointer text-sm"
            >
              Load Sample Data
            </button>
            <button
              onClick={() => {
                setFormData({
                  parentName: "",
                  relation: "Father",
                  guardianOf: "",
                  aadhaar: "",
                  parentAddress: "",
                  studentName: "",
                  incomeLimit: "8,00,000",
                  date: new Date().toISOString().split("T")[0],
                  place: "Bidar",
                });
              }}
              className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-all cursor-pointer text-sm"
            >
              Reset Form
            </button>
            <button
              onClick={downloadPDF}
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-6 py-2.5 rounded-lg shadow-md hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer text-sm flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print / Save PDF
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
