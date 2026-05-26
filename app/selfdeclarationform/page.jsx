"use client";

import React, { useState } from "react";

export default function StudentSelfDeclarationForm() {
  const [formData, setFormData] = useState({
    studentName: "",
    studentAge: "",
    studentAadhaar: "",
    parentName: "",
    studentAddress: "",
    collegeName: "Government Engineering College, Bidar",
    course: "BE",
    branch: "Computer Science & Engineering",
    semester: "6",
    usn: "",
    cetNumber: "",
    loanAmount: "",
    loanAmountWords: "",
    collegeAccountNo: "",
    collegeIfsc: "",
    collegeBankName: "",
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
      studentName: "ANWAR PATEL",
      studentAge: "20",
      studentAadhaar: "4820 1829 3821",
      parentName: "KHASIM PATIL",
      studentAddress: "H.No. 4-12-85/A, Gumpa Road, Bidar - 585403",
      collegeName: "Government Engineering College, Bidar",
      course: "BE",
      branch: "Computer Science & Engineering",
      semester: "6",
      usn: "3DG22CS011",
      cetNumber: "ES281",
      loanAmount: "60000",
      loanAmountWords: "Sixty Thousand Only",
      collegeAccountNo: "38920192831",
      collegeIfsc: "SBIN0000854",
      collegeBankName: "State Bank of India, Bidar",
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
      <title>Student Self-Declaration Form - KMDC</title>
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
          margin-bottom: 30px;
        }
        .field {
          border-bottom: 1px dotted #000;
          padding: 0 5px;
          display: inline-block;
          text-transform: uppercase;
          font-weight: bold;
        }
        .bank-details-box {
          border: 1px solid #000;
          padding: 15px;
          margin: 20px 0;
          background-color: #fafafa;
        }
        .bank-grid {
          display: grid;
          grid-template-columns: 180px 1fr;
          gap: 8px;
        }
        .bank-label {
          font-weight: bold;
        }
        .footer-signs {
          margin-top: 60px;
          display: flex;
          justify-content: space-between;
        }
        .signature-block {
          text-align: center;
          width: 200px;
        }
        .signature-line {
          border-top: 1px solid #000;
          margin-top: 40px;
          font-weight: bold;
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
        <span style="font-size: 15px; display: block; margin-top: 10px;">STUDENT SELF-DECLARATION FORM FOR ARIVU EDUCATION LOAN</span>
      </div>

      <div class="content">
        I, <span class="field" style="min-width: 220px;">${formData.studentName}</span>, 
        aged about <span class="field" style="min-width: 40px; text-align:center;">${formData.studentAge}</span> years, 
        Son / Daughter of Mr. <span class="field" style="min-width: 200px;">${formData.parentName}</span>, 
        residing at <span class="field" style="min-width: 320px;">${formData.studentAddress}</span>, 
        bearing Aadhaar Number <span class="field" style="min-width: 140px; text-align:center;">${formData.studentAadhaar}</span> 
        and USN <span class="field" style="min-width: 110px; text-align:center;">${formData.usn}</span>, 
        do hereby declare and state as follows:<br/><br/>

        1. I have been admitted to <span class="field" style="min-width: 300px;">${formData.collegeName}</span>, 
        for the <span class="field" style="min-width: 60px; text-align:center;">${formData.course}</span> course in the 
        branch of <span class="field" style="min-width: 250px;">${formData.branch}</span>, 
        currently studying in <span class="field" style="min-width: 50px; text-align:center;">${formData.semester}</span> semester 
        under CET/NEET Roll No <span class="field" style="min-width: 110px; text-align:center;">${formData.cetNumber}</span>.<br/><br/>

        2. I have applied for the ARIVU Education Loan scheme of the Karnataka Minorities Development Corporation for the academic year, and the Corporation has sanctioned a loan amount of 
        Rs. <span class="field" style="min-width: 100px; text-align:center;">${formData.loanAmount}</span> /- 
        (Rupees <span class="field" style="min-width: 280px;">${formData.loanAmountWords}</span> Only).<br/><br/>

        3. I hereby request and authorize KMDC to disburse/credit the sanctioned ARIVU education loan amount directly to my College bank account as per the bank details specified below:
        
        <div class="bank-details-box">
          <div class="bank-grid">
            <div class="bank-label">College Account Name:</div>
            <div style="font-weight: bold; text-transform: uppercase;">PRINCIPAL, ${formData.collegeName}</div>
            
            <div class="bank-label">Bank Account Number:</div>
            <div style="font-weight: bold; font-family: monospace; font-size: 15px;">${formData.collegeAccountNo}</div>
            
            <div class="bank-label">IFSC Code:</div>
            <div style="font-weight: bold; font-family: monospace; font-size: 15px; text-transform: uppercase;">${formData.collegeIfsc}</div>
            
            <div class="bank-label">Bank Name & Branch:</div>
            <div style="font-weight: bold; text-transform: uppercase;">${formData.collegeBankName}</div>
          </div>
        </div>

        4. I guarantee and declare that the education loan sanctioned to me will be utilized solely for paying my college academic fees, and I bind myself and my parent/guardian (as guarantor) to repay the loan amount with applicable service charges as scheduled by KMDC.
      </div>

      <div style="margin-top: 40px;">
        Date: <strong>${formData.date}</strong><br/>
        Place: <strong>${formData.place}</strong>
      </div>

      <div class="footer-signs">
        <div class="signature-block">
          <div class="signature-line">Signature of Parent/Guardian<br/>(Guarantor)</div>
        </div>
        <div class="signature-block">
          <div class="signature-line">Signature of Candidate / Student<br/>(Applicant)</div>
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
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-emerald-50/20 text-gray-900">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl border border-slate-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-emerald-600 px-8 py-6 text-white text-center">
          <h1 className="text-2xl font-bold tracking-wide">STUDENT SELF-DECLARATION FORM</h1>
          <p className="text-emerald-100 text-sm mt-1">KMDC ARIVU Education Loan Scheme (Direct College Disbursement)</p>
        </div>

        {/* Form Container */}
        <div className="p-8">
          <div className="space-y-8">
            
            {/* Section 1: Student Information */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-emerald-600 rounded-full"></span>
                1. Personal Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Student Full Name</label>
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleInputChange}
                    placeholder="Enter student name as in records"
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Parent / Guardian Name</label>
                  <input
                    type="text"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleInputChange}
                    placeholder="Enter parent/guardian full name"
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Student Age</label>
                  <input
                    type="number"
                    name="studentAge"
                    value={formData.studentAge}
                    onChange={handleInputChange}
                    placeholder="e.g. 20"
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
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
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div className="col-span-1 md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Residing Address</label>
                  <input
                    type="text"
                    name="studentAddress"
                    value={formData.studentAddress}
                    onChange={handleInputChange}
                    placeholder="Complete residential address with PIN"
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Academic details */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-emerald-600 rounded-full"></span>
                2. Academic & College Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">College Name</label>
                  <input
                    type="text"
                    name="collegeName"
                    value={formData.collegeName}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Course Name</label>
                  <input
                    type="text"
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    placeholder="e.g. BE / MBBS / BArch"
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Branch / Specialization</label>
                  <input
                    type="text"
                    name="branch"
                    value={formData.branch}
                    onChange={handleInputChange}
                    placeholder="e.g. Computer Science / Mechanical"
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Current Semester</label>
                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <option key={sem} value={sem.toString()}>
                        Semester {sem}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">University Seat Number (USN)</label>
                  <input
                    type="text"
                    name="usn"
                    value={formData.usn}
                    onChange={handleInputChange}
                    placeholder="Enter VTU USN"
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800 uppercase"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">KEA CET / NEET Roll Number</label>
                  <input
                    type="text"
                    name="cetNumber"
                    value={formData.cetNumber}
                    onChange={handleInputChange}
                    placeholder="Enter KEA Entrance Roll No"
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800 uppercase"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Loan and College Bank Details */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-emerald-600 rounded-full"></span>
                3. KMDC Loan & College Bank Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Sanctioned Loan Amount (Rs.)</label>
                  <input
                    type="number"
                    name="loanAmount"
                    value={formData.loanAmount}
                    onChange={handleInputChange}
                    placeholder="e.g. 50000"
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Loan Amount in Words</label>
                  <input
                    type="text"
                    name="loanAmountWords"
                    value={formData.loanAmountWords}
                    onChange={handleInputChange}
                    placeholder="e.g. Fifty Thousand Only"
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div className="col-span-1 md:col-span-2 bg-slate-50/60 p-4 rounded-xl border border-slate-100 space-y-4">
                  <p className="text-xs text-slate-500 font-semibold mb-2 uppercase tracking-wide">Official College Bank Account Details (For Direct Sanction Credit)</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Bank Account Number</label>
                      <input
                        type="text"
                        name="collegeAccountNo"
                        value={formData.collegeAccountNo}
                        onChange={handleInputChange}
                        placeholder="Enter college account no"
                        className="w-full border-b border-slate-300 focus:border-emerald-500 outline-none pb-1 text-sm bg-transparent font-semibold font-mono text-slate-800"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">IFSC Code</label>
                      <input
                        type="text"
                        name="collegeIfsc"
                        value={formData.collegeIfsc}
                        onChange={handleInputChange}
                        placeholder="e.g. SBIN0000854"
                        className="w-full border-b border-slate-300 focus:border-emerald-500 outline-none pb-1 text-sm bg-transparent font-semibold font-mono text-slate-800 uppercase"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Bank & Branch Name</label>
                      <input
                        type="text"
                        name="collegeBankName"
                        value={formData.collegeBankName}
                        onChange={handleInputChange}
                        placeholder="e.g. SBI Bidar Main Branch"
                        className="w-full border-b border-slate-300 focus:border-emerald-500 outline-none pb-1 text-sm bg-transparent font-semibold text-slate-800"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4: Signature details */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-emerald-600 rounded-full"></span>
                4. Signoff Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Place</label>
                  <input
                    type="text"
                    name="place"
                    value={formData.place}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-emerald-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Action buttons */}
          <div className="mt-10 border-t border-slate-100 pt-6 flex flex-wrap justify-end gap-3">
            <button
              onClick={handleLoadSample}
              className="px-5 py-2.5 rounded-lg bg-emerald-50 border border-emerald-150 text-emerald-700 font-bold hover:bg-emerald-100 transition-all cursor-pointer text-sm"
            >
              Load Sample Data
            </button>
            <button
              onClick={() => {
                setFormData({
                  studentName: "",
                  studentAge: "",
                  studentAadhaar: "",
                  parentName: "",
                  studentAddress: "",
                  collegeName: "Government Engineering College, Bidar",
                  course: "BE",
                  branch: "Computer Science & Engineering",
                  semester: "6",
                  usn: "",
                  cetNumber: "",
                  loanAmount: "",
                  loanAmountWords: "",
                  collegeAccountNo: "",
                  collegeIfsc: "",
                  collegeBankName: "",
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
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-lg shadow-md hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer text-sm flex items-center gap-2"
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
