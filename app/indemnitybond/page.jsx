"use client";

import React, { useState } from "react";

export default function IndemnityBondForm() {
  const [formData, setFormData] = useState({
    studentName: "",
    studentAge: "",
    studentAddress: "",
    admissionYear: new Date().getFullYear().toString(),
    course: "BE",
    cetNumber: "",
    neetNumber: "",
    parentName: "",
    parentAge: "",
    parentAadhaar: "",
    parentAddress: "",
    loanAmount: "",
    loanAmountWords: "",
    witness1: "",
    witness2: "",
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
      studentAddress: "H.No. 4-12-85/A, Gumpa Road, Bidar - 585403",
      admissionYear: "2022",
      course: "BE - Computer Science & Engineering",
      cetNumber: "ES281",
      neetNumber: "",
      parentName: "KHASIM PATIL",
      parentAge: "52",
      parentAadhaar: "3891 0281 9283",
      parentAddress: "H.No. 4-12-85/A, Gumpa Road, Bidar - 585403",
      loanAmount: "60000",
      loanAmountWords: "Sixty Thousand Only",
      witness1: "RAHUL DESHMUKH, BIDAR",
      witness2: "SANJAY KULKARNI, BIDAR",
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
      <title>Indemnity Bond - KMDC Arivu Loan</title>
      <style>
        @media print {
          body { margin: 0; }
          .no-print { display: none !important; }
        }
        body {
          font-family: 'Times New Roman', Arial, sans-serif;
          font-size: 13px;
          line-height: 1.6;
          margin: 40px 60px;
          color: #000;
        }
        /* Spacing for physical Rs. 50 Stamp Paper printing */
        .stamp-paper-header {
          height: 180px;
          border: 1px dashed #ccc;
          display: flex;
          align-items: center;
          justify-content: center;
          font-style: italic;
          color: #666;
          margin-bottom: 20px;
          text-align: center;
          font-size: 14px;
        }
        .header {
          text-align: center;
          font-size: 16px;
          font-weight: bold;
          margin-bottom: 25px;
          text-transform: uppercase;
          text-decoration: underline;
        }
        .content {
          text-align: justify;
          margin-bottom: 30px;
        }
        .field {
          border-bottom: 1px dotted #000;
          padding: 0 4px;
          display: inline-block;
          text-transform: uppercase;
          font-weight: bold;
        }
        .witness-section {
          margin-top: 40px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .footer-signs {
          margin-top: 60px;
          display: flex;
          justify-content: space-between;
        }
        .signature-block {
          text-align: center;
          width: 220px;
        }
        .signature-line {
          border-top: 1px solid #000;
          margin-top: 45px;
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
        <div style="background-color: #eff6ff; padding: 10px; border-radius: 6px; margin-bottom: 15px; font-size: 12px; color: #1e40af;">
          <strong>Print Setting Note:</strong> A dashed border block is added below representing the <strong>Rs.50 Stamp Paper Header</strong> space. It will hide when printing. Adjust margins in the print dialog if required.
        </div>
        <button class="print-btn" onclick="window.print()">🖨️ Print / Save as PDF</button>
        <button class="print-btn" onclick="window.close()" style="background: #dc2626;">❌ Close</button>
      </div>

      <div class="stamp-paper-header no-print">
        [ Leave space at the top of the sheet for printing directly onto the Rs. 50 Physical Stamp Paper ]
      </div>

      <div class="header">INDEMNITY BOND (AGREEMENT: I)</div>

      <div class="content">
        This Indemnity Bond is executed on this <span class="field" style="min-width: 40px; text-align:center;">${formData.date.split("-")[2]}</span> 
        day of <span class="field" style="min-width: 70px; text-align:center;">${new Date(formData.date).toLocaleString('default', { month: 'long' })}</span> 
        by <span class="field" style="min-width: 200px;">${formData.studentName}</span>, 
        aged about <span class="field" style="min-width: 35px; text-align:center;">${formData.studentAge}</span> years, 
        residing at <span class="field" style="min-width: 350px;">${formData.studentAddress}</span>, 
        seeking to get admission under KEA in the year <span class="field" style="min-width: 50px; text-align:center;">${formData.admissionYear}</span>, 
        for the course of <span class="field" style="min-width: 140px;">${formData.course}</span>, 
        with KEA CET Roll No <span class="field" style="min-width: 90px; text-align:center;">${formData.cetNumber || "N/A"}</span> 
        and NEET Roll No <span class="field" style="min-width: 90px; text-align:center;">${formData.neetNumber || "N/A"}</span> 
        (hereinafter referred as "Beneficiary / Candidate").<br/><br/>

        AND Mr./Mrs. <span class="field" style="min-width: 200px;">${formData.parentName}</span>, 
        aged about <span class="field" style="min-width: 35px; text-align:center;">${formData.parentAge}</span> years, 
        bearing Aadhaar Number <span class="field" style="min-width: 140px; text-align:center;">${formData.parentAadhaar}</span>, 
        residing at <span class="field" style="min-width: 350px;">${formData.parentAddress}</span>, 
        as parent/guardian (hereinafter referred as "Guarantor / Indemnifier").<br/><br/>

        Whereas the Beneficiary and Guarantor hereby jointly and severally execute this Indemnity Bond in favour of the **Managing Director, Karnataka Minorities Development Corporation, KMDC BHAVAN, Seshadripuram, Bengaluru - 560020** (hereinafter referred as the "Corporation").<br/><br/>

        We bind ourselves to abide by the terms and conditions of the ARIVU Education Loan scheme, under which a loan amount of 
        Rs. <span class="field" style="min-width: 90px; text-align:center;">${formData.loanAmount}</span> /- 
        (Rupees <span class="field" style="min-width: 300px;">${formData.loanAmountWords}</span> Only) 
        has been sanctioned. We undertake to repay the entire sanctioned amount along with service charges in regular installments. If the candidate fails to repay the loan, the Guarantor shall be liable to clear the outstanding dues.
      </div>

      <div style="margin-top: 30px;">
        Date: <strong>${formData.date}</strong><br/>
        Place: <strong>${formData.place}</strong>
      </div>

      <div class="witness-section">
        <div>
          <strong>Witness 1 (Name &amp; Address):</strong><br/>
          <span style="display:block; margin-top: 5px; font-weight: bold; text-transform: uppercase;">${formData.witness1 || "__________________________"}</span>
        </div>
        <div>
          <strong>Witness 2 (Name &amp; Address):</strong><br/>
          <span style="display:block; margin-top: 5px; font-weight: bold; text-transform: uppercase;">${formData.witness2 || "__________________________"}</span>
        </div>
      </div>

      <div class="footer-signs">
        <div class="signature-block">
          <div class="signature-line">Signature of Guarantor / Parent</div>
        </div>
        <div class="signature-block">
          <div class="signature-line">Signature of Beneficiary / Student</div>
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
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-violet-50/20 text-gray-900">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl border border-slate-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-violet-600 px-8 py-6 text-white text-center">
          <h1 className="text-2xl font-bold tracking-wide">KMDC ARIVU INDEMNITY BOND</h1>
          <p className="text-violet-100 text-sm mt-1">Agreement: I (Required on Rs. 50 Stamp Paper &amp; Notary)</p>
        </div>

        {/* Form Container */}
        <div className="p-8">
          <div className="space-y-8">
            
            {/* Section 1: Student Details */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-violet-600 rounded-full"></span>
                1. Student (Beneficiary) Details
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
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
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
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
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
                    placeholder="Student residential address"
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">KEA CET Number</label>
                  <input
                    type="text"
                    name="cetNumber"
                    value={formData.cetNumber}
                    onChange={handleInputChange}
                    placeholder="KEA CET roll number"
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">KEA NEET Number</label>
                  <input
                    type="text"
                    name="neetNumber"
                    value={formData.neetNumber}
                    onChange={handleInputChange}
                    placeholder="KEA NEET roll number"
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Course Name</label>
                  <input
                    type="text"
                    name="course"
                    value={formData.course}
                    placeholder="e.g. BE / MBBS"
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Admission Year</label>
                  <input
                    type="text"
                    name="admissionYear"
                    value={formData.admissionYear}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Parent/Guarantor Details */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-violet-600 rounded-full"></span>
                2. Parent / Guarantor Details
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Parent/Guardian Name</label>
                  <input
                    type="text"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleInputChange}
                    placeholder="Guarantor's full name"
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Parent Age</label>
                  <input
                    type="number"
                    name="parentAge"
                    value={formData.parentAge}
                    onChange={handleInputChange}
                    placeholder="e.g. 52"
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Parent Aadhaar No</label>
                  <input
                    type="text"
                    name="parentAadhaar"
                    value={formData.parentAadhaar}
                    onChange={handleInputChange}
                    placeholder="12-digit Aadhaar number"
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div className="col-span-1 md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Guarantor Address</label>
                  <input
                    type="text"
                    name="parentAddress"
                    value={formData.parentAddress}
                    onChange={handleInputChange}
                    placeholder="Parent's residential address"
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Loan amount & Witnesses */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-violet-600 rounded-full"></span>
                3. KMDC Arivu Loan Details &amp; Witnesses
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Loan Amount (Rs.)</label>
                  <input
                    type="number"
                    name="loanAmount"
                    value={formData.loanAmount}
                    onChange={handleInputChange}
                    placeholder="e.g. 80000"
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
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
                    placeholder="e.g. Eighty Thousand Only"
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Witness 1 (Name &amp; Address)</label>
                  <input
                    type="text"
                    name="witness1"
                    value={formData.witness1}
                    onChange={handleInputChange}
                    placeholder="Full name &amp; general location of Witness 1"
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Witness 2 (Name &amp; Address)</label>
                  <input
                    type="text"
                    name="witness2"
                    value={formData.witness2}
                    onChange={handleInputChange}
                    placeholder="Full name &amp; general location of Witness 2"
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Document Signoff Info */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-violet-600 rounded-full"></span>
                4. Notary Location &amp; Signing Date
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Date of signing</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Notary Location (Place)</label>
                  <input
                    type="text"
                    name="place"
                    value={formData.place}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-violet-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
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
              className="px-5 py-2.5 rounded-lg bg-violet-50 border border-violet-100 text-violet-700 font-bold hover:bg-violet-100 transition-all cursor-pointer text-sm"
            >
              Load Sample Data
            </button>
            <button
              onClick={() => {
                setFormData({
                  studentName: "",
                  studentAge: "",
                  studentAddress: "",
                  admissionYear: new Date().getFullYear().toString(),
                  course: "BE",
                  cetNumber: "",
                  neetNumber: "",
                  parentName: "",
                  parentAge: "",
                  parentAadhaar: "",
                  parentAddress: "",
                  loanAmount: "",
                  loanAmountWords: "",
                  witness1: "",
                  witness2: "",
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
              className="bg-violet-600 hover:bg-violet-700 text-white font-bold px-6 py-2.5 rounded-lg shadow-md hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer text-sm flex items-center gap-2"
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
