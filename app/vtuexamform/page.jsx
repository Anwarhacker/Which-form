"use client";

import React, { useState, useEffect } from "react";

export default function VTUExamForm() {
  const [formData, setFormData] = useState({
    name: "",
    course: "BE",
    usn: "",
    semester: "6",
    contact: "",
    email: "",
    accountNumber: "",
    ifscCode: "",
    bankName: "",
    totalFees: "1650", // Calculated initially with 1 exam subject
    manualOverride: false,
  });

  const [rows, setRows] = useState([
    { slNo: 1, subjectName: "", subjectCode: "", type: "Exam" },
  ]);

  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  // Recalculate fees automatically when rows or override status changes
  useEffect(() => {
    if (formData.manualOverride) return;

    let examCount = 0;
    let rvCount = 0;
    let pcCount = 0;

    rows.forEach((row) => {
      if (row.type === "Exam") examCount++;
      else if (row.type === "Revaluation") rvCount++;
      else if (row.type === "Photocopy") pcCount++;
    });

    let computedTotal = 0;
    
    // Exam fee structure: base registration fee 1500 (if any exam paper is taken) + 150 per paper
    if (examCount > 0) {
      computedTotal += 1500 + examCount * 150;
    }
    
    // RV and Photocopy fees
    computedTotal += rvCount * 400;
    computedTotal += pcCount * 300;

    setFormData((prev) => ({
      ...prev,
      totalFees: computedTotal.toString(),
    }));
  }, [rows, formData.manualOverride]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleRowChange = (index, field, value) => {
    const newRows = [...rows];
    newRows[index][field] = value;
    setRows(newRows);
  };

  const addSubject = () => {
    setRows([
      ...rows,
      {
        slNo: rows.length + 1,
        subjectName: "",
        subjectCode: "",
        type: "Exam",
      },
    ]);
  };

  const removeLastSubject = () => {
    if (rows.length > 1) {
      setRows(rows.slice(0, -1));
    }
  };

  const clearAllSubjects = () => {
    setRows([{ slNo: 1, subjectName: "", subjectCode: "", type: "Exam" }]);
  };

  const validateForm = () => {
    const errors = [];
    if (!formData.name.trim()) errors.push("Candidate Name is required");
    if (!formData.course.trim()) errors.push("Course/Branch is required");
    if (!formData.usn.trim()) errors.push("USN is required");
    if (!formData.semester.trim()) errors.push("Semester is required");
    if (!formData.contact.trim()) errors.push("Contact Number is required");
    if (!formData.email.trim()) errors.push("Email ID is required");

    const hasValidSubject = rows.some(
      (row) => row.subjectName.trim() && row.subjectCode.trim()
    );
    if (!hasValidSubject) {
      errors.push("At least one complete subject (Name & Code) is required");
    }

    if (!formData.totalFees.trim() || isNaN(parseFloat(formData.totalFees))) {
      errors.push("A valid Total Fee amount is required");
    }

    return errors;
  };

  const downloadPDF = async () => {
    const errors = validateForm();
    if (errors.length > 0) {
      alert("Please correct the following fields:\n\n• " + errors.join("\n• "));
      return;
    }

    setIsGeneratingPDF(true);
    try {
      const printWindow = window.open("", "_blank");
      
      // Calculate row-specific fees for high fidelity printed invoice
      const getRowFee = (type) => {
        if (type === "Exam") return "Rs. 150.00";
        if (type === "Revaluation") return "Rs. 400.00";
        if (type === "Photocopy") return "Rs. 300.00";
        return "-";
      };

      const tableRowsHtml = rows
        .map(
          (row) => `
        <tr>
          <td style="text-align: center;">${row.slNo}</td>
          <td style="text-align: left; padding-left: 10px;">${row.subjectName}</td>
          <td style="text-align: center; font-family: monospace;">${row.subjectCode.toUpperCase()}</td>
          <td style="text-align: center;">${row.type}</td>
          <td style="text-align: right; padding-right: 15px;">${getRowFee(row.type)}</td>
        </tr>
      `
        )
        .join("");

      // Calculate final breakdown info to print
      const examCount = rows.filter(r => r.type === "Exam").length;
      const breakdownText = examCount > 0 
        ? `Includes Rs. 1500.00 Base Exam Fee + Rs. 150.00 per Exam paper.` 
        : `RV/Photocopy subject fees cumulative.`;

      const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>VTU Application Form - ${formData.usn}</title>
        <style>
          @media print {
            body { margin: 0; }
            .no-print { display: none !important; }
          }
          body {
            font-family: Arial, sans-serif;
            font-size: 11px;
            line-height: 1.4;
            margin: 15px 30px;
            color: #000;
          }
          .header-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 15px;
          }
          .logo-cell {
            width: 70px;
            text-align: center;
            vertical-align: middle;
          }
          .logo-img {
            height: 60px;
            width: auto;
          }
          .header-text {
            text-align: center;
            vertical-align: middle;
          }
          .header-text h1 { font-size: 15px; margin: 2px 0; font-weight: bold; }
          .header-text h2 { font-size: 12px; margin: 2px 0; font-weight: bold; }
          .header-text h3 { font-size: 11px; margin: 2px 0; }
          .header-text h4 { font-size: 13px; margin: 8px 0 2px 0; font-weight: bold; text-decoration: underline; }
          
          .info-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 15px;
          }
          .info-table td {
            padding: 5px;
            border: 1px solid #000;
          }
          .info-table td.label {
            font-weight: bold;
            background-color: #f5f5f5;
            width: 20%;
          }
          .info-table td.val {
            width: 30%;
            text-transform: uppercase;
          }

          .subjects-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
            margin-bottom: 10px;
          }
          .subjects-table th, .subjects-table td {
            border: 1px solid #000;
            padding: 6px;
          }
          .subjects-table th {
            background-color: #f5f5f5;
            font-weight: bold;
            text-align: center;
          }
          
          .summary-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 5px;
            margin-bottom: 15px;
          }
          .summary-table td {
            padding: 6px;
            border: 1px solid #000;
          }

          .signatures {
            margin-top: 50px;
            display: flex;
            justify-content: space-between;
          }
          .signature-box {
            text-align: center;
            width: 200px;
          }
          .sig-line {
            border-top: 1px solid #000;
            margin-top: 40px;
            font-weight: bold;
            font-size: 11px;
          }

          .print-btn {
            background: #1e40af;
            color: white;
            padding: 8px 16px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 12px;
            margin: 10px;
          }
          .print-btn:hover {
            background: #1e3a8a;
          }
        </style>
      </head>
      <body>
        <div class="no-print" style="text-align: center; margin-bottom: 15px;">
          <button class="print-btn" onclick="window.print()">🖨️ Print / Save as PDF (A4 Layout)</button>
          <button class="print-btn" onclick="window.close()" style="background: #dc2626;">❌ Close</button>
        </div>

        <table class="header-table">
          <tr>
            <td class="logo-cell">
              <img src="/logo.png" class="logo-img" onerror="this.style.display='none'" />
            </td>
            <td class="header-text">
              <h1>GOVERNMENT OF KARNATAKA</h1>
              <h2>Department of Collegiate & Technical Education</h2>
              <h3>Government Engineering College, Bidar – 585403 | VTU Affiliated</h3>
              <h4>APPLICATION FORM FOR EXAMINATION / REVALUATION / PHOTOCOPY</h4>
            </td>
          </tr>
        </table>

        <table class="info-table">
          <tr>
            <td class="label">Candidate Name:</td>
            <td class="val">${formData.name}</td>
            <td class="label">Course / Branch:</td>
            <td class="val">${formData.course}</td>
          </tr>
          <tr>
            <td class="label">USN No:</td>
            <td class="val" style="font-family: monospace; font-weight: bold;">${formData.usn}</td>
            <td class="label">Current Semester:</td>
            <td class="val">${formData.semester}</td>
          </tr>
          <tr>
            <td class="label">Contact No:</td>
            <td class="val">${formData.contact}</td>
            <td class="label">Email ID:</td>
            <td class="val" style="text-transform: none;">${formData.email}</td>
          </tr>
        </table>

        <div style="font-weight: bold; font-size: 12px; margin-top: 15px; margin-bottom: 5px; color: #1e40af; text-align: center;">
          SUBJECTS APPLIED DETAILS
        </div>

        <table class="subjects-table">
          <thead>
            <tr>
              <th style="width: 8%;">Sl. No</th>
              <th style="width: 47%;">Subject Title</th>
              <th style="width: 15%;">Subject Code</th>
              <th style="width: 15%;">Type</th>
              <th style="width: 15%;">Unit Fee</th>
            </tr>
          </thead>
          <tbody>
            ${tableRowsHtml}
          </tbody>
        </table>

        <table class="summary-table">
          <tr>
            <td style="width: 60%; font-size: 10px; color: #555;">
              <strong>Note:</strong> ${breakdownText}
            </td>
            <td style="width: 20%; font-weight: bold; background-color: #f5f5f5; text-align: right;">Total Subjects:</td>
            <td style="width: 20%; font-weight: bold; text-align: center;">${rows.length}</td>
          </tr>
          <tr>
            <td style="font-size: 10px; color: #555;">
              <strong>Bank Reference:</strong> ${formData.bankName ? `${formData.bankName} - A/C: ${formData.accountNumber}` : 'Not Specified'}
            </td>
            <td style="font-weight: bold; background-color: #f5f5f5; text-align: right; font-size: 12px; color: #1e40af;">Total Fees Paid:</td>
            <td style="font-weight: bold; text-align: center; font-size: 12px; color: #1e40af;">Rs. ${parseFloat(formData.totalFees).toFixed(2)}</td>
          </tr>
        </table>

        <div style="margin-top: 15px; border: 1px solid #000; padding: 8px; font-size: 10px; line-height: 1.5;">
          <strong>Candidate Declaration:</strong> I hereby declare that the details furnished above are correct and authentic to the best of my knowledge. I have selected the subjects correctly and paid the prescribed fees online. I understand that any discrepancy in subject codes may lead to rejection of my application.
        </div>

        <div class="signatures">
          <div class="signature-box">
            <div class="sig-line">HOD Signature (Branch)</div>
          </div>
          <div class="signature-box">
            <div class="sig-line">Office / Verifier Signature</div>
          </div>
          <div class="signature-box">
            <div class="sig-line">Candidate Signature</div>
          </div>
        </div>
      </body>
      </html>
      `;

      printWindow.document.write(htmlContent);
      printWindow.document.close();
      printWindow.focus();
    } catch (err) {
      console.error(err);
      alert("Error triggering print layout. Please review details.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-indigo-50/20 text-gray-900">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl border border-slate-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-indigo-600 px-8 py-6 text-white text-center relative">
          <h1 className="text-2xl font-bold tracking-wide">VTU EXAM APPLICATION PORTAL</h1>
          <p className="text-indigo-100 text-sm mt-1">Government Engineering College, Bidar – 585403</p>
        </div>

        {/* Form */}
        <div className="p-8">
          <div className="space-y-8">
            
            {/* Candidate Details */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-indigo-600 rounded-full"></span>
                1. Candidate Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Candidate Full Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter student name"
                    className="w-full border-b-2 border-slate-200 focus:border-indigo-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Course &amp; Branch <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    placeholder="e.g. BE - Computer Science"
                    className="w-full border-b-2 border-slate-200 focus:border-indigo-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">University Seat Number (USN) <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="usn"
                    value={formData.usn}
                    onChange={handleInputChange}
                    placeholder="e.g. 3DG22CS011"
                    className="w-full border-b-2 border-slate-200 focus:border-indigo-500 outline-none pb-1.5 text-sm transition-colors font-semibold uppercase tracking-wider text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Semester <span className="text-red-500">*</span></label>
                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-indigo-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-850"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <option key={sem} value={sem.toString()}>
                        Semester {sem}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Contact Number <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleInputChange}
                    placeholder="10-digit mobile number"
                    className="w-full border-b-2 border-slate-200 focus:border-indigo-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Email ID <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="student@example.com"
                    className="w-full border-b-2 border-slate-200 focus:border-indigo-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Subject Details Table */}
            <div>
              <div className="flex justify-between items-center border-b border-slate-200 pb-2 mb-4">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-1.5 h-5 bg-indigo-600 rounded-full"></span>
                  2. Applied Subjects details
                </h3>
                
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={addSubject}
                    className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer"
                  >
                    + Add Subject
                  </button>
                  {rows.length > 1 && (
                    <button
                      type="button"
                      onClick={removeLastSubject}
                      className="bg-rose-50 text-rose-700 hover:bg-rose-100 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer"
                    >
                      Remove Last
                    </button>
                  )}
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-700 text-xs font-bold uppercase border-b border-slate-250">
                      <th className="p-3 text-center w-12 border-r border-slate-200">Sl</th>
                      <th className="p-3 text-left border-r border-slate-200">Subject Name</th>
                      <th className="p-3 text-center w-36 border-r border-slate-200">Subject Code</th>
                      <th className="p-3 text-center w-36 border-r border-slate-200">Apply Type</th>
                      <th className="p-3 text-right w-36">Est. Unit Cost</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {rows.map((row, idx) => (
                      <tr
                        key={idx}
                        className={`border-b border-slate-100 last:border-0 ${
                          idx % 2 === 0 ? "bg-white" : "bg-slate-50/30"
                        }`}
                      >
                        <td className="p-3 text-center font-bold border-r border-slate-150 text-slate-500">
                          {row.slNo}
                        </td>
                        <td className="p-2 border-r border-slate-150">
                          <input
                            type="text"
                            value={row.subjectName}
                            onChange={(e) => handleRowChange(idx, "subjectName", e.target.value)}
                            placeholder="Enter full subject title"
                            className="w-full px-2 py-1 outline-none text-slate-800 font-medium placeholder-slate-400 bg-transparent"
                            required
                          />
                        </td>
                        <td className="p-2 border-r border-slate-150">
                          <input
                            type="text"
                            value={row.subjectCode}
                            onChange={(e) => handleRowChange(idx, "subjectCode", e.target.value)}
                            placeholder="e.g. BCS601"
                            className="w-full px-2 py-1 outline-none text-slate-850 font-mono text-center uppercase placeholder-slate-400 bg-transparent"
                            required
                          />
                        </td>
                        <td className="p-2 border-r border-slate-150">
                          <select
                            value={row.type}
                            onChange={(e) => handleRowChange(idx, "type", e.target.value)}
                            className="w-full px-2 py-1 outline-none text-slate-800 font-medium bg-transparent"
                          >
                            <option value="Exam">Regular Exam</option>
                            <option value="Revaluation">Revaluation</option>
                            <option value="Photocopy">Photocopy Paper</option>
                          </select>
                        </td>
                        <td className="p-3 text-right text-slate-500 font-medium">
                          {row.type === "Exam" && "Rs. 150.00 (+Base)"}
                          {row.type === "Revaluation" && "Rs. 400.00"}
                          {row.type === "Photocopy" && "Rs. 300.00"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Dynamic Fee Calculation summary box */}
              <div className="mt-4 p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="text-xs text-slate-500">
                  <p className="font-bold text-slate-700 uppercase mb-0.5">Estimated VTU Fee Structure:</p>
                  <p>• Regular Exam: Rs. 1500.00 base application fee + Rs. 150.00 per subject.</p>
                  <p>• Revaluation: Rs. 400.00 / subject. &nbsp;&nbsp;|&nbsp;&nbsp; Photocopy: Rs. 300.00 / subject.</p>
                </div>
                
                <div className="flex items-center gap-4 self-end md:self-auto">
                  <div className="flex items-center gap-2 border border-slate-200 bg-white rounded-lg px-3 py-1">
                    <input
                      type="checkbox"
                      id="manualOverride"
                      name="manualOverride"
                      checked={formData.manualOverride}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-indigo-650 cursor-pointer"
                    />
                    <label htmlFor="manualOverride" className="text-xs font-semibold text-slate-650 cursor-pointer select-none">
                      Override Fee
                    </label>
                  </div>
                  
                  <div className="text-right">
                    <span className="text-xs font-semibold text-slate-500 uppercase block">Total Fees Due (Rs.)</span>
                    <div className="flex items-center gap-1.5 mt-0.5 justify-end">
                      <span className="font-bold text-slate-650">Rs.</span>
                      <input
                        type="number"
                        name="totalFees"
                        value={formData.totalFees}
                        onChange={handleInputChange}
                        disabled={!formData.manualOverride}
                        className={`w-28 text-right font-black text-lg bg-transparent border-b outline-none ${
                          formData.manualOverride 
                            ? "border-indigo-500 text-indigo-700" 
                            : "border-transparent text-slate-800"
                        }`}
                        min="0"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bank Details */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-indigo-600 rounded-full"></span>
                3. Student Bank details (For refunds if applicable)
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Account Number</label>
                  <input
                    type="text"
                    name="accountNumber"
                    value={formData.accountNumber}
                    onChange={handleInputChange}
                    placeholder="Enter bank account no"
                    className="w-full border-b-2 border-slate-200 focus:border-indigo-500 outline-none pb-1.5 text-sm transition-colors font-mono font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">IFSC Code</label>
                  <input
                    type="text"
                    name="ifscCode"
                    value={formData.ifscCode}
                    onChange={handleInputChange}
                    placeholder="e.g. SBIN0000854"
                    className="w-full border-b-2 border-slate-200 focus:border-indigo-500 outline-none pb-1.5 text-sm transition-colors font-mono font-semibold text-slate-800 uppercase"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Bank Name &amp; Branch</label>
                  <input
                    type="text"
                    name="bankName"
                    value={formData.bankName}
                    onChange={handleInputChange}
                    placeholder="e.g. State Bank of India"
                    className="w-full border-b-2 border-slate-200 focus:border-indigo-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Action buttons */}
          <div className="mt-10 border-t border-slate-100 pt-6 flex flex-wrap justify-end gap-3">
            <button
              onClick={clearAllSubjects}
              className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-550 font-bold hover:bg-slate-50 transition-all cursor-pointer text-xs"
            >
              Clear Subjects
            </button>
            <button
              onClick={handleLoadSample}
              className="px-4 py-2.5 rounded-lg bg-indigo-50 border border-indigo-150 text-indigo-700 font-bold hover:bg-indigo-100 transition-all cursor-pointer text-xs"
            >
              Load Sample Data
            </button>
            <button
              onClick={resetForm}
              className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-650 font-bold hover:bg-slate-50 transition-all cursor-pointer text-xs"
            >
              Reset Form
            </button>
            <button
              onClick={downloadPDF}
              disabled={isGeneratingPDF}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2.5 rounded-lg shadow-md hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer text-sm flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              {isGeneratingPDF ? "Compiling PDF..." : "Print / Download PDF"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );

  function resetForm() {
    setFormData({
      name: "",
      course: "BE",
      usn: "",
      semester: "6",
      contact: "",
      email: "",
      accountNumber: "",
      ifscCode: "",
      bankName: "",
      totalFees: "1650",
      manualOverride: false,
    });
    setRows([{ slNo: 1, subjectName: "", subjectCode: "", type: "Exam" }]);
  }

  function handleLoadSample() {
    setFormData({
      name: "ANWAR PATEL",
      course: "BE - Computer Science & Engineering",
      usn: "3DG22CS011",
      semester: "6",
      contact: "9876543210",
      email: "anwarpatel@example.com",
      accountNumber: "38920192831",
      ifscCode: "SBIN0000854",
      bankName: "State Bank of India",
      totalFees: "1950",
      manualOverride: false,
    });
    setRows([
      { slNo: 1, subjectName: "CLOUD COMPUTING", subjectCode: "BCS601", type: "Exam" },
      { slNo: 2, subjectName: "MACHINE LEARNING", subjectCode: "BCS602", type: "Exam" },
      { slNo: 3, subjectName: "DEVOPS", subjectCode: "BCSL657D", type: "Exam" },
    ]);
  }
}
