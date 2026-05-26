"use client";

import React, { useState } from "react";

export default function BusPassForm() {
  const [formData, setFormData] = useState({
    studentName: "",
    fatherName: "",
    dob: "",
    gender: "Male",
    address: "",
    collegeName: "",
    course: "BE",
    branch: "",
    year: "1st Year",
    admissionNo: "",
    routeFrom: "",
    routeTo: "",
    distance: "",
    category: "General",
    academicYear: `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`,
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
      dob: "2005-08-12",
      gender: "Male",
      address: "H.No. 4-12-85/A, Gumpa Road, Bidar - 585403",
      collegeName: "Government Engineering College, Bidar",
      course: "BE",
      branch: "Computer Science & Engineering",
      year: "3rd Year (6th Sem)",
      admissionNo: "3DG22CS011",
      routeFrom: "Bidar Bus Stand",
      routeTo: "GEC Bidar Campus (Gumpa)",
      distance: "6",
      category: "General",
      academicYear: "2025-2026",
    });
  };

  const handleReset = () => {
    setFormData({
      studentName: "",
      fatherName: "",
      dob: "",
      gender: "Male",
      address: "",
      collegeName: "",
      course: "BE",
      branch: "",
      year: "1st Year",
      admissionNo: "",
      routeFrom: "",
      routeTo: "",
      distance: "",
      category: "General",
      academicYear: `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`,
    });
  };

  const downloadPDF = () => {
    const printWindow = window.open("", "_blank");

    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>KSRTC Student Bus Pass Application</title>
      <style>
        @media print {
          body { margin: 0; }
          .no-print { display: none !important; }
        }
        body {
          font-family: 'Times New Roman', Times, serif;
          font-size: 13px;
          line-height: 1.5;
          margin: 30px 40px;
          color: #000;
        }
        .header-container {
          text-align: center;
          border-bottom: 2px double #000;
          padding-bottom: 10px;
          margin-bottom: 20px;
        }
        .dept-title {
          font-size: 16px;
          font-weight: bold;
          text-transform: uppercase;
        }
        .sub-title {
          font-size: 14px;
          font-weight: bold;
          margin-top: 5px;
          text-decoration: underline;
        }
        .photo-box {
          float: right;
          width: 120px;
          height: 140px;
          border: 1px dashed #000;
          text-align: center;
          font-size: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: 20px;
          margin-bottom: 10px;
        }
        .info-table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 20px;
        }
        .info-table td {
          padding: 6px 4px;
          vertical-align: top;
        }
        .label-cell {
          width: 25%;
          font-weight: bold;
        }
        .value-cell {
          border-bottom: 1px dotted #000;
          text-transform: uppercase;
        }
        .declaration-header {
          font-weight: bold;
          margin-top: 15px;
          text-decoration: underline;
        }
        .declaration-text {
          text-align: justify;
          font-size: 12px;
          margin-bottom: 25px;
        }
        .cert-box {
          border: 1.5px solid #000;
          padding: 15px;
          margin-top: 20px;
          border-radius: 4px;
        }
        .cert-title {
          text-align: center;
          font-weight: bold;
          text-transform: uppercase;
          margin-bottom: 10px;
          text-decoration: underline;
        }
        .fill-blank {
          border-bottom: 1px solid #000;
          display: inline-block;
          padding: 0 4px;
          font-weight: bold;
          text-transform: uppercase;
        }
        .footer-signs {
          margin-top: 40px;
          display: flex;
          justify-content: space-between;
          text-align: center;
        }
        .sign-block {
          width: 30%;
        }
        .sign-line {
          border-top: 1px solid #000;
          margin-top: 40px;
          font-size: 11px;
          font-weight: bold;
        }
        .print-btn {
          background: #ea580c;
          color: white;
          padding: 8px 16px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 14px;
          margin: 10px;
        }
        .print-btn:hover {
          background: #c2410c;
        }
      </style>
    </head>
    <body>
      <div class="no-print" style="text-align: center; margin-bottom: 20px;">
        <button class="print-btn" onclick="window.print()">🖨️ Print Application</button>
        <button class="print-btn" onclick="window.close()" style="background: #dc2626;">❌ Close</button>
      </div>

      <div class="header-container">
        <div class="dept-title">KARNATAKA STATE ROAD TRANSPORT CORPORATION</div>
        <div class="sub-title">APPLICATION FOR STUDENT CONCESSION BUS PASS (${formData.academicYear})</div>
      </div>

      <div class="photo-box">
        Affix Passport size Photograph here<br/>(Attested by Principal)
      </div>

      <table class="info-table">
        <tr>
          <td class="label-cell">Name of the Student:</td>
          <td class="value-cell" colspan="3">${formData.studentName}</td>
        </tr>
        <tr>
          <td class="label-cell">Father's / Guardian Name:</td>
          <td class="value-cell" colspan="3">${formData.fatherName}</td>
        </tr>
        <tr>
          <td class="label-cell">Date of Birth:</td>
          <td class="value-cell">${formData.dob ? new Date(formData.dob).toLocaleDateString('en-GB') : ''}</td>
          <td class="label-cell" style="text-align: right; padding-right: 15px;">Gender:</td>
          <td class="value-cell">${formData.gender}</td>
        </tr>
        <tr>
          <td class="label-cell">Residential Address:</td>
          <td class="value-cell" colspan="3" style="font-size: 12px;">${formData.address}</td>
        </tr>
        <tr>
          <td class="label-cell">College / School Name:</td>
          <td class="value-cell" colspan="3">${formData.collegeName}</td>
        </tr>
        <tr>
          <td class="label-cell">Course &amp; Branch:</td>
          <td class="value-cell">${formData.course} - ${formData.branch}</td>
          <td class="label-cell" style="text-align: right; padding-right: 15px;">Year / Class:</td>
          <td class="value-cell">${formData.year}</td>
        </tr>
        <tr>
          <td class="label-cell">Admission No / USN:</td>
          <td class="value-cell">${formData.admissionNo}</td>
          <td class="label-cell" style="text-align: right; padding-right: 15px;">Category:</td>
          <td class="value-cell">${formData.category}</td>
        </tr>
        <tr>
          <td class="label-cell">Route From (Origin):</td>
          <td class="value-cell">${formData.routeFrom}</td>
          <td class="label-cell" style="text-align: right; padding-right: 15px;">Route To (College):</td>
          <td class="value-cell">${formData.routeTo}</td>
        </tr>
        <tr>
          <td class="label-cell">Distance (in KM):</td>
          <td class="value-cell" colspan="3">${formData.distance} KM</td>
        </tr>
      </table>

      <div class="declaration-header">Declaration by the Applicant</div>
      <div class="declaration-text">
        I hereby declare that the information provided above is true and correct to the best of my knowledge. If any information is found incorrect or if I misuse the pass, the KSRTC authorities have full right to cancel my concession pass and take appropriate legal actions. I undertake to abide by all the rules and regulations of KSRTC regarding student concession travel.
      </div>

      <div class="footer-signs">
        <div class="sign-block">
          <div class="sign-line">Signature of the Parent/Guardian</div>
        </div>
        <div class="sign-block">
          <div class="sign-line">Signature of the Student</div>
        </div>
      </div>

      <div class="cert-box">
        <div class="cert-title">Institution Certificate / Bonafide verification</div>
        <div style="text-align: justify; line-height: 1.8;">
          This is to certify that Sri / Kumari <span class="fill-blank" style="min-width: 250px; text-align:center;">${formData.studentName}</span> 
          is a bonafide student of <span class="fill-blank" style="min-width: 320px; text-align:center;">${formData.collegeName}</span>. 
          He/She is studying in <span class="fill-blank" style="min-width: 80px; text-align:center;">${formData.year}</span> of 
          course <span class="fill-blank" style="min-width: 150px; text-align:center;">${formData.course} (${formData.branch})</span> 
          during the academic session <span class="fill-blank" style="min-width: 100px; text-align:center;">${formData.academicYear}</span>. 
          His/Her residential address as per college records is verified and correct. The distance from their residence to the institution is 
          <span class="fill-blank" style="min-width: 60px; text-align:center;">${formData.distance} KM</span>.
        </div>
        <br/>
        <div class="footer-signs" style="margin-top: 25px;">
          <div class="sign-block" style="text-align: left;">
            Date: _________________<br/>
            Place: _________________
          </div>
          <div class="sign-block">
            <div class="sign-line">Principal Signature with College Seal</div>
          </div>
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
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-orange-50/20 text-gray-900">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl border border-slate-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-orange-600 px-8 py-6 text-white text-center">
          <h1 className="text-2xl font-bold tracking-wide">KSRTC STUDENT BUS PASS APPLICATION</h1>
          <p className="text-orange-100 text-sm mt-1">Concession Travel Permit (Attestation Required)</p>
        </div>

        {/* Form Container */}
        <div className="p-8">
          <div className="space-y-8">
            
            {/* Section 1: Student Details */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-orange-600 rounded-full"></span>
                1. Student Profile
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Student Full Name</label>
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleInputChange}
                    placeholder="Enter student's name"
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800 bg-white"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Father's/Guardian Name</label>
                  <input
                    type="text"
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleInputChange}
                    placeholder="Enter father's name"
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Date of Birth</label>
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800 bg-white"
                  >
                    <option value="General">General</option>
                    <option value="SC / ST">SC / ST</option>
                    <option value="OBC">OBC</option>
                    <option value="PWD (Differently Abled)">PWD (Differently Abled)</option>
                  </select>
                </div>

                <div className="md:col-span-3">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Residential Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Complete residential address"
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Section 2: College Details */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-orange-600 rounded-full"></span>
                2. Academic Enrolment
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">College / School Name</label>
                  <input
                    type="text"
                    name="collegeName"
                    value={formData.collegeName}
                    onChange={handleInputChange}
                    placeholder="Name of school or college"
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Academic Year</label>
                  <input
                    type="text"
                    name="academicYear"
                    value={formData.academicYear}
                    onChange={handleInputChange}
                    placeholder="e.g. 2025-26"
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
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
                    placeholder="e.g. BE / BSc / BCom"
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Branch / Stream</label>
                  <input
                    type="text"
                    name="branch"
                    value={formData.branch}
                    onChange={handleInputChange}
                    placeholder="e.g. Computer Science"
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Class / Year</label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800 bg-white"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year (6th Sem)">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Admission Number / USN</label>
                  <input
                    type="text"
                    name="admissionNo"
                    value={formData.admissionNo}
                    onChange={handleInputChange}
                    placeholder="e.g. 3DG22CS011"
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors uppercase font-medium text-slate-800"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Commute Route */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-orange-600 rounded-full"></span>
                3. Concession Route Details
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">From (Origin)</label>
                  <input
                    type="text"
                    name="routeFrom"
                    value={formData.routeFrom}
                    onChange={handleInputChange}
                    placeholder="Home bus stand name"
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">To (Destination)</label>
                  <input
                    type="text"
                    name="routeTo"
                    value={formData.routeTo}
                    onChange={handleInputChange}
                    placeholder="College bus stand name"
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Distance (in KM)</label>
                  <input
                    type="number"
                    name="distance"
                    value={formData.distance}
                    onChange={handleInputChange}
                    placeholder="e.g. 6"
                    className="w-full border-b-2 border-slate-200 focus:border-orange-500 outline-none pb-1.5 text-sm transition-colors font-medium text-slate-800"
                    required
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
              className="px-5 py-2.5 rounded-lg bg-orange-50 border border-orange-100 text-orange-700 font-bold hover:bg-orange-100 transition-all cursor-pointer text-sm"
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
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-2.5 rounded-lg shadow-md hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer text-sm flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print Concession Form
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
