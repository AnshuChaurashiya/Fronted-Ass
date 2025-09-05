'use client'
import { useState } from "react";
import { CiFilter } from "react-icons/ci";
import { GoPin } from "react-icons/go";
import { TbBell } from "react-icons/tb";
import { FaRegStar } from "react-icons/fa";
import { FaRegCalendarCheck } from "react-icons/fa6";
import { FaRegUser } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { HiMenu, HiX } from "react-icons/hi";

export default function TopNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const icons = [
    { name: "Filter", component: CiFilter },
    { name: "Pin", component: GoPin },
    { name: "Bell", component: TbBell },
    { name: "Star", component: FaRegStar },
    { name: "Calendar", component: FaRegCalendarCheck },
    { name: "User", component: FaRegUser },
    { name: "Settings", component: IoSettingsOutline },
  ];

  const menuItems = [
    "HOME",
    "CRM",
    "UTILITIES",
    { name: "INSURANCE", hasDropdown: true },
    { name: "ASSETS", hasDropdown: true },
    "MUTUAL",
    "RESEARCH",
    "TRANSACT ONLINE",
    "GOAL GPS",
    "FINANCIAL PLANNING",
    "WEALTH REPORT",
    { name: "OTHER", hasDropdown: true },
  ];

  return (
    <div className="bg-white shadow-sm">
      {/* Top Bar */}
      <div className="border-b border-gray-200">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo and Search */}
          <div className="flex items-center space-x-4">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <h1 className="text-lg font-bold text-gray-900 hidden sm:block">
                Wealth Elite
              </h1>
            </div>

            {/* Search (hidden on mobile) */}
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="ex Live portfolio"
                className="pl-10 pr-4 py-2 border text-black text-[14px] border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <svg
                className="w-5 h-5 text-gray-400 absolute left-3 top-2.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-3">
            {/* Icons (hidden on mobile) */}
            <div className="hidden md:flex items-center space-x-2">
              {icons.map(({ name, component: Icon }, index) => (
                <button
                  key={index}
                  title={name}
                  className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200"
                >
                  <Icon className="w-4 h-4 text-gray-600" />
                </button>
              ))}
            </div>

            {/* Logout button (hidden on mobile) */}
            <button className="hidden md:block px-4 py-2 bg-[#fcb5b5] border border-red-600 text-red-500 font-semibold rounded-full hover:bg-red-600 cursor-pointer hover:text-white">
              Logout
            </button>

            {/* Hamburger (mobile only) */}
            <button
              className="md:hidden w-10 h-10 flex items-center justify-center text-gray-600"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Menu (desktop) */}
      <div className="bg-red-600 hidden md:block">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-center space-x-5 py-3 w-full overflow-x-auto text-white text-sm font-medium">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-center space-x-1 whitespace-normal cursor-pointer hover:text-red-200"
              >
                <span>{typeof item === "string" ? item : item.name}</span>
                {typeof item === "object" && item.hasDropdown && (
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="bg-red-600 md:hidden">
          <nav className="flex flex-col space-y-3 py-4 px-6 text-white text-base font-medium">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between cursor-pointer hover:text-red-200"
              >
                <span>{typeof item === "string" ? item : item.name}</span>
                {typeof item === "object" && item.hasDropdown && (
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                )}
              </div>
            ))}

            {/* Mobile extra: icons + logout */}
            <div className="flex flex-wrap gap-2 mt-4">
              {icons.map(({ name, component: Icon }, index) => (
                <button
                  key={index}
                  title={name}
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200"
                >
                  <Icon className="w-5 h-5 text-gray-600" />
                </button>
              ))}
            </div>
            <button className="mt-4 w-full py-2 bg-[#fcb5b5] border border-red-600 text-red-500 font-semibold rounded-full hover:bg-red-600 cursor-pointer hover:text-white">
              Logout
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}
