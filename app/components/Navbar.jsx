"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const mainNavItems = [
  { name: "Dashboard", path: "/" },
  { name: "Overview", path: "/overview" },
];

const templateItems = [
  { name: "VTU Exam Form", path: "/vtuexamform", desc: "Official exam, RV & photocopy application" },
  { name: "VTU Results", path: "/vturesult", desc: "Provisional results and SGPA calculator" },
  { name: "Student Dec", path: "/selfdeclarationform", desc: "Student undertaking for ARIVU loan" },
  { name: "Parent Dec", path: "/parentdeclaration", desc: "Parent income declaration for KMDC" },
  { name: "Indemnity Bond", path: "/indemnitybond", desc: "Legal Rs. 50 stamp paper agreement" },
  { name: "KSRTC Bus Pass", path: "/buspassform", desc: "Student bus pass concession application" },
  { name: "SSP Scholarship", path: "/sspscholarshipform", desc: "SSP portal self-declaration undertaking" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false); // Mobile menu open
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // Desktop dropdown open
  const [isMobileTemplatesOpen, setIsMobileTemplatesOpen] = useState(false); // Mobile templates open
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    setIsDropdownOpen(false);
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo / Brand */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-wide">
                WhichForm
              </span>
              <span className="px-2 py-0.5 text-xs font-semibold bg-blue-50 text-blue-600 rounded-full border border-blue-100">
                Portal
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {mainNavItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-blue-50 text-blue-600 shadow-sm border border-blue-100/50"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            {/* Templates Dropdown Trigger */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none cursor-pointer ${
                  isDropdownOpen || templateItems.some((item) => pathname === item.path)
                    ? "bg-blue-50 text-blue-600 border border-blue-100/50"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <span>Templates</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isDropdownOpen ? "transform rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Templates Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl bg-white border border-gray-100 shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-2 border-b border-gray-50">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Available Templates
                    </p>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {templateItems.map((item) => {
                      const isActive = pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          href={item.path}
                          className={`flex flex-col px-4 py-2.5 transition-colors ${
                            isActive
                              ? "bg-blue-50/75 text-blue-600"
                              : "text-gray-700 hover:bg-gray-50 hover:text-gray-950"
                          }`}
                        >
                          <span className="text-sm font-semibold">{item.name}</span>
                          <span className="text-[11px] text-gray-400 font-normal leading-normal">
                            {item.desc}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="border-t border-gray-50 px-4 py-2 bg-slate-50/50 rounded-b-xl">
                    <Link
                      href="/overview"
                      className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center justify-between"
                    >
                      <span>Explore all in Overview</span>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 focus:outline-none transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${isOpen ? "block" : "hidden"} md:hidden bg-white border-b border-gray-100 shadow-lg`}
        id="mobile-menu"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {mainNavItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-lg text-base font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-blue-50 text-blue-600 border border-blue-100/50"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                {item.name}
              </Link>
            );
          })}

          {/* Mobile Collapsible Templates */}
          <div className="space-y-1">
            <button
              onClick={() => setIsMobileTemplatesOpen(!isMobileTemplatesOpen)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors focus:outline-none"
            >
              <span>Templates</span>
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${
                  isMobileTemplatesOpen ? "transform rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {isMobileTemplatesOpen && (
              <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50/50 rounded-lg">
                {templateItems.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`block px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? "bg-blue-50 text-blue-600 border border-blue-100/50"
                          : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
                <Link
                  href="/overview"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-bold text-blue-600 hover:bg-blue-50 transition-all"
                >
                  View All Templates Overview
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
