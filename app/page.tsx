"use client";

import { useState, useEffect } from "react";
import {
  ChevronDown,
  X,
  Menu,
  ShoppingBag,
  User,
  Sun,
  Moon,
} from "lucide-react";
import { Dropdown, Modal, Toggle } from "@/lib/headless";

/**
 * Zatiq Headless UI Library - Examples Showcase
 *
 * This page demonstrates the headless components with styled implementations
 */
export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Initialize dark mode from localStorage (client-side only)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const savedMode = localStorage.getItem("darkMode");
      return savedMode === "true";
    }
    return false;
  });

  // Sync dark class with state on mount and ensure localStorage is set
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Set default if first visit
      if (localStorage.getItem("darkMode") === null) {
        localStorage.setItem("darkMode", "false");
      }

      // Apply dark class based on current state
      if (isDarkMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  }, [isDarkMode]);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    console.log("Toggling dark mode:", { current: isDarkMode, new: newMode });
    setIsDarkMode(newMode);

    if (newMode) {
      document.documentElement.classList.add("dark");
      console.log("Added dark class");
    } else {
      document.documentElement.classList.remove("dark");
      console.log("Removed dark class");
    }

    localStorage.setItem("darkMode", newMode.toString());
    console.log("HTML classes:", document.documentElement.classList.toString());
  };

  return (
    <div
      className={`min-h-screen transition-colors ${
        isDarkMode ? "bg-gray-50" : "bg-gray-900"
      }`}
    >
      {/* Header */}
      <header
        className={`border-b sticky top-0 z-50 animate-slideInDown ${
          isDarkMode
            ? "bg-white border-gray-200"
            : "bg-gray-800 border-gray-700"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1
                className={`text-2xl font-bold animate-fadeIn animate-delay-200 ${
                  isDarkMode ? "text-gray-900" : "text-white"
                }`}
              >
                Zatiq Headless UI
              </h1>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="/components"
                className={`transition-all duration-300 hover:scale-110 animate-fadeIn animate-delay-300 ${
                  isDarkMode
                    ? "text-gray-700 hover:text-gray-900"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Components
              </a>
              <a
                href="#examples"
                className={`transition-all duration-300 hover:scale-110 animate-fadeIn animate-delay-400 ${
                  isDarkMode
                    ? "text-gray-700 hover:text-gray-900"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Examples
              </a>
              <a
                href="#docs"
                className={`transition-all duration-300 hover:scale-110 animate-fadeIn animate-delay-500 ${
                  isDarkMode
                    ? "text-gray-700 hover:text-gray-900"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Documentation
              </a>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 animate-fadeIn animate-delay-600 ${
                  isDarkMode
                    ? "bg-gray-100 hover:bg-gray-200"
                    : "bg-gray-700 hover:bg-gray-600"
                }`}
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <Moon className="w-5 h-5 text-gray-700 animate-rotateIn" />
                ) : (
                  <Sun className="w-5 h-5 text-yellow-500 animate-rotateIn" />
                )}
              </button>
              <a
                href="https://github.com"
                className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-all duration-300 hover:scale-105 animate-fadeIn animate-delay-700 ${
                  isDarkMode
                    ? "bg-gray-900 hover:bg-gray-800"
                    : "bg-gray-700 hover:bg-gray-600"
                }`}
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className={`text-5xl font-bold mb-6 animate-fadeInUp animate-delay-200 ${
              isDarkMode ? "text-gray-900" : "text-white"
            }`}
          >
            Build with Headless Components
          </h2>
          <p
            className={`text-xl mb-8 animate-fadeInUp animate-delay-400 ${
              isDarkMode ? "text-gray-600" : "text-gray-400"
            }`}
          >
            Unstyled, accessible UI components for React. Following SOLID
            principles with TypeScript support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp animate-delay-600">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-8 py-3 text-lg font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all duration-300 hover:scale-110 hover:shadow-xl"
            >
              See Examples
            </button>
            <a
              href="#components"
              className={`px-8 py-3 text-lg font-medium border-2 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl ${
                isDarkMode
                  ? "text-gray-900 bg-white border-gray-900 hover:bg-gray-50"
                  : "text-white bg-gray-800 border-gray-600 hover:bg-gray-700"
              }`}
            >
              Browse Components
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="components"
        className={`py-20 px-4 ${isDarkMode ? "bg-white" : "bg-gray-800"}`}
      >
        <div className="max-w-7xl mx-auto">
          <h3
            className={`text-3xl font-bold mb-12 text-center ${
              isDarkMode ? "text-gray-900" : "text-white"
            }`}
          >
            Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              className={`p-6 border rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fadeInUp animate-delay-200 ${
                isDarkMode
                  ? "border-gray-200 bg-gray-50"
                  : "border-gray-700 bg-gray-900/50"
              }`}
            >
              <h4
                className={`text-xl font-semibold mb-3 ${
                  isDarkMode ? "text-gray-900" : "text-white"
                }`}
              >
                Fully Headless
              </h4>
              <p className={isDarkMode ? "text-gray-600" : "text-gray-400"}>
                No styles included. Complete control over your component styling
                and design.
              </p>
            </div>
            <div
              className={`p-6 border rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fadeInUp animate-delay-400 ${
                isDarkMode
                  ? "border-gray-200 bg-gray-50"
                  : "border-gray-700 bg-gray-900/50"
              }`}
            >
              <h4
                className={`text-xl font-semibold mb-3 ${
                  isDarkMode ? "text-gray-900" : "text-white"
                }`}
              >
                Accessible
              </h4>
              <p className={isDarkMode ? "text-gray-600" : "text-gray-400"}>
                Built-in ARIA attributes, keyboard navigation, and focus
                management.
              </p>
            </div>
            <div
              className={`p-6 border rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fadeInUp animate-delay-600 ${
                isDarkMode
                  ? "border-gray-200 bg-gray-50"
                  : "border-gray-700 bg-gray-900/50"
              }`}
            >
              <h4
                className={`text-xl font-semibold mb-3 ${
                  isDarkMode ? "text-gray-900" : "text-white"
                }`}
              >
                TypeScript First
              </h4>
              <p className={isDarkMode ? "text-gray-600" : "text-gray-400"}>
                Full type safety with generics, polymorphic components, and
                IntelliSense.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Examples */}
      <section id="examples" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h3
            className={`text-3xl font-bold mb-12 text-center ${
              isDarkMode ? "text-gray-900" : "text-white"
            }`}
          >
            Component Examples
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Dropdown Example */}
            <div>
              <h4
                className={`text-2xl font-semibold mb-4 ${
                  isDarkMode ? "text-gray-900" : "text-white"
                }`}
              >
                Dropdown
              </h4>
              <p
                className={`mb-6 ${
                  isDarkMode ? "text-gray-600" : "text-gray-400"
                }`}
              >
                Headless dropdown with compound components, render props, and
                hooks API.
              </p>

              <div
                className={`p-8 border rounded-lg ${
                  isDarkMode
                    ? "bg-white border-gray-200"
                    : "bg-gray-800 border-gray-700"
                }`}
              >
                <div className="flex flex-wrap gap-4">
                  {/* Example 1: Basic Dropdown */}
                  <Dropdown>
                    <Dropdown.Button
                      className={`px-4 py-2 text-white rounded-lg transition-all duration-300 hover:scale-105 flex items-center gap-2 ${
                        isDarkMode
                          ? "bg-gray-900 hover:bg-gray-800"
                          : "bg-gray-700 hover:bg-gray-600"
                      }`}
                    >
                      {({ isOpen }) => (
                        <>
                          Options
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </>
                      )}
                    </Dropdown.Button>
                    <Dropdown.Items
                      className={`absolute mt-2 w-48 border rounded-lg shadow-lg overflow-hidden z-50 ${
                        isDarkMode
                          ? "bg-white border-gray-200"
                          : "bg-gray-800 border-gray-700"
                      }`}
                    >
                      <Dropdown.Item
                        className={`w-full px-4 py-2 text-left transition-colors ${
                          isDarkMode
                            ? "text-gray-900 hover:bg-gray-100"
                            : "text-gray-100 hover:bg-gray-700"
                        }`}
                      >
                        Edit
                      </Dropdown.Item>
                      <Dropdown.Item
                        className={`w-full px-4 py-2 text-left transition-colors ${
                          isDarkMode
                            ? "text-gray-900 hover:bg-gray-100"
                            : "text-gray-100 hover:bg-gray-700"
                        }`}
                      >
                        Duplicate
                      </Dropdown.Item>
                      <Dropdown.Item
                        className={`w-full px-4 py-2 text-left transition-colors ${
                          isDarkMode
                            ? "text-gray-900 hover:bg-gray-100"
                            : "text-gray-100 hover:bg-gray-700"
                        }`}
                      >
                        Archive
                      </Dropdown.Item>
                      <Dropdown.Item
                        disabled
                        className={`w-full px-4 py-2 text-left opacity-50 cursor-not-allowed ${
                          isDarkMode ? "text-gray-900" : "text-gray-100"
                        }`}
                      >
                        Delete (disabled)
                      </Dropdown.Item>
                    </Dropdown.Items>
                  </Dropdown>

                  {/* Example 2: Styled Dropdown */}
                  <Dropdown
                    onSelect={(value) => console.log("Selected:", value)}
                  >
                    <Dropdown.Button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                      Actions
                      <ChevronDown className="w-4 h-4" />
                    </Dropdown.Button>
                    <Dropdown.Items
                      className={`absolute mt-2 w-56 border rounded-lg shadow-xl overflow-hidden z-50 ${
                        isDarkMode
                          ? "bg-white border-gray-200"
                          : "bg-gray-800 border-gray-700"
                      }`}
                    >
                      <div className="p-2">
                        <Dropdown.Item
                          value="settings"
                          className={`w-full px-3 py-2 text-left rounded-md transition-colors ${
                            isDarkMode
                              ? "hover:bg-blue-50 text-gray-700 hover:text-blue-600"
                              : "hover:bg-blue-900/30 text-gray-200 hover:text-blue-400"
                          }`}
                        >
                          <User className="w-4 h-4 inline mr-2" />
                          Account Settings
                        </Dropdown.Item>
                        <Dropdown.Item
                          value="orders"
                          className={`w-full px-3 py-2 text-left rounded-md transition-colors ${
                            isDarkMode
                              ? "hover:bg-blue-50 text-gray-700 hover:text-blue-600"
                              : "hover:bg-blue-900/30 text-gray-200 hover:text-blue-400"
                          }`}
                        >
                          <ShoppingBag className="w-4 h-4 inline mr-2" />
                          My Orders
                        </Dropdown.Item>
                        <div
                          className={`border-t my-2 ${
                            isDarkMode ? "border-gray-200" : "border-gray-700"
                          }`}
                        />
                        <Dropdown.Item
                          value="signout"
                          className={`w-full px-3 py-2 text-left rounded-md transition-colors ${
                            isDarkMode
                              ? "hover:bg-red-50 text-gray-700 hover:text-red-600"
                              : "hover:bg-red-900/30 text-gray-200 hover:text-red-400"
                          }`}
                        >
                          Sign Out
                        </Dropdown.Item>
                      </div>
                    </Dropdown.Items>
                  </Dropdown>

                  {/* Example 3: Custom Styled Dropdown */}
                  <Dropdown>
                    <Dropdown.Button className="px-4 py-2 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all flex items-center gap-2">
                      Menu
                      <Menu className="w-4 h-4" />
                    </Dropdown.Button>
                    <Dropdown.Items
                      className={`absolute mt-2 w-64 border rounded-xl shadow-2xl overflow-hidden z-50 ${
                        isDarkMode
                          ? "bg-white border-gray-200"
                          : "bg-gray-800 border-gray-700"
                      }`}
                    >
                      <div className="p-3">
                        <div
                          className={`px-3 py-2 text-xs font-semibold uppercase ${
                            isDarkMode ? "text-gray-500" : "text-gray-400"
                          }`}
                        >
                          Navigation
                        </div>
                        <Dropdown.Item
                          className={`w-full px-3 py-2.5 text-left rounded-lg transition-all ${
                            isDarkMode
                              ? "hover:bg-linear-to-r hover:from-purple-50 hover:to-blue-50 text-gray-700"
                              : "hover:bg-linear-to-r hover:from-purple-900/30 hover:to-blue-900/30 text-gray-200"
                          }`}
                        >
                          Dashboard
                        </Dropdown.Item>
                        <Dropdown.Item
                          className={`w-full px-3 py-2.5 text-left rounded-lg transition-all ${
                            isDarkMode
                              ? "hover:bg-linear-to-r hover:from-purple-50 hover:to-blue-50 text-gray-700"
                              : "hover:bg-linear-to-r hover:from-purple-900/30 hover:to-blue-900/30 text-gray-200"
                          }`}
                        >
                          Projects
                        </Dropdown.Item>
                        <Dropdown.Item
                          className={`w-full px-3 py-2.5 text-left rounded-lg transition-all ${
                            isDarkMode
                              ? "hover:bg-linear-to-r hover:from-purple-50 hover:to-blue-50 text-gray-700"
                              : "hover:bg-linear-to-r hover:from-purple-900/30 hover:to-blue-900/30 text-gray-200"
                          }`}
                        >
                          Team
                        </Dropdown.Item>
                      </div>
                    </Dropdown.Items>
                  </Dropdown>
                </div>

                <div
                  className={`mt-6 p-4 rounded-lg ${
                    isDarkMode ? "bg-gray-50" : "bg-gray-900/50"
                  }`}
                >
                  <p
                    className={`text-sm ${
                      isDarkMode ? "text-gray-600" : "text-gray-400"
                    }`}
                  >
                    <strong>Try it:</strong> Click any dropdown to see the
                    different styling approaches. All use the same headless
                    component.
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Example */}
            <div>
              <h4
                className={`text-2xl font-semibold mb-4 ${
                  isDarkMode ? "text-gray-900" : "text-white"
                }`}
              >
                Modal
              </h4>
              <p
                className={`mb-6 ${
                  isDarkMode ? "text-gray-600" : "text-gray-400"
                }`}
              >
                Accessible modal with portal rendering, focus trap, and body
                scroll lock.
              </p>

              <div
                className={`p-8 border rounded-lg ${
                  isDarkMode
                    ? "bg-white border-gray-200"
                    : "bg-gray-800 border-gray-700"
                }`}
              >
                <button
                  onClick={() => setIsModalOpen(true)}
                  className={`px-6 py-3 text-white rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl ${
                    isDarkMode
                      ? "bg-gray-900 hover:bg-gray-800"
                      : "bg-gray-700 hover:bg-gray-600"
                  }`}
                >
                  Open Modal
                </button>

                <div
                  className={`mt-6 p-4 rounded-lg ${
                    isDarkMode ? "bg-gray-50" : "bg-gray-900/50"
                  }`}
                >
                  <p
                    className={`text-sm mb-2 ${
                      isDarkMode ? "text-gray-600" : "text-gray-400"
                    }`}
                  >
                    <strong>Features:</strong>
                  </p>
                  <ul
                    className={`text-sm space-y-1 ${
                      isDarkMode ? "text-gray-600" : "text-gray-400"
                    }`}
                  >
                    <li>• ESC key to close</li>
                    <li>• Click overlay to dismiss</li>
                    <li>• Focus trap inside modal</li>
                    <li>• Body scroll lock</li>
                    <li>• Portal rendering</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Toggle Example */}
            <div>
              <h4
                className={`text-2xl font-semibold mb-4 ${
                  isDarkMode ? "text-gray-900" : "text-white"
                }`}
              >
                Toggle
              </h4>
              <p
                className={`mb-6 ${
                  isDarkMode ? "text-gray-600" : "text-gray-400"
                }`}
              >
                Headless toggle component with 2 styled variants: Round and
                Square.
              </p>

              <div
                className={`p-8 border rounded-lg ${
                  isDarkMode
                    ? "bg-white border-gray-200"
                    : "bg-gray-800 border-gray-700"
                }`}
              >
                <div className="space-y-6">
                  {/* Round Variant */}
                  <div>
                    <h5
                      className={`font-semibold mb-3 ${
                        isDarkMode ? "text-gray-900" : "text-white"
                      }`}
                    >
                      Round Variant
                    </h5>
                    <div className="flex flex-wrap gap-4">
                      <label className="inline-flex items-center gap-3 cursor-pointer animate-fadeIn">
                        <Toggle defaultChecked={true} as="div">
                          {({ checked }: { checked: boolean }) => (
                            <div className="relative inline-flex items-center h-6 w-11 rounded-full transition-all duration-300">
                              <div
                                className={`absolute inset-0 rounded-full transition-colors duration-300 ${
                                  checked ? "bg-blue-600" : "bg-gray-300"
                                }`}
                              />
                              <div
                                className={`absolute bg-white h-5 w-5 rounded-full shadow-lg transition-all duration-300 top-0.5 animate-bounceIn ${
                                  checked ? "left-5.5 scale-110" : "left-0.5"
                                }`}
                              />
                            </div>
                          )}
                        </Toggle>
                        <span className="text-sm font-medium text-gray-700">
                          Blue
                        </span>
                      </label>

                      <label className="inline-flex items-center gap-3 cursor-pointer animate-fadeIn">
                        <Toggle defaultChecked={true} as="div">
                          {({ checked }: { checked: boolean }) => (
                            <div className="relative inline-flex items-center h-6 w-11 rounded-full transition-all duration-300">
                              <div
                                className={`absolute inset-0 rounded-full transition-colors duration-300 ${
                                  checked ? "bg-green-600" : "bg-gray-300"
                                }`}
                              />
                              <div
                                className={`absolute bg-white h-5 w-5 rounded-full shadow-lg transition-all duration-300 top-0.5 animate-bounceIn ${
                                  checked ? "left-5.5 scale-110" : "left-0.5"
                                }`}
                              />
                            </div>
                          )}
                        </Toggle>
                        <span className="text-sm font-medium text-gray-700">
                          Green
                        </span>
                      </label>

                      <label className="inline-flex items-center gap-3 cursor-pointer animate-fadeIn">
                        <Toggle defaultChecked={true} as="div">
                          {({ checked }: { checked: boolean }) => (
                            <div className="relative inline-flex items-center h-6 w-11 rounded-full transition-all duration-300">
                              <div
                                className={`absolute inset-0 rounded-full transition-colors duration-300 ${
                                  checked ? "bg-purple-600" : "bg-gray-300"
                                }`}
                              />
                              <div
                                className={`absolute bg-white h-5 w-5 rounded-full shadow-lg transition-all duration-300 top-0.5 animate-bounceIn ${
                                  checked ? "left-5.5 scale-110" : "left-0.5"
                                }`}
                              />
                            </div>
                          )}
                        </Toggle>
                        <span className="text-sm font-medium text-gray-700">
                          Purple
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Square Variant */}
                  <div>
                    <h5
                      className={`font-semibold mb-3 ${
                        isDarkMode ? "text-gray-900" : "text-white"
                      }`}
                    >
                      Square Variant
                    </h5>
                    <div className="flex flex-wrap gap-4">
                      <label className="inline-flex items-center gap-3 cursor-pointer animate-fadeIn">
                        <Toggle defaultChecked={true} as="div">
                          {({ checked }: { checked: boolean }) => (
                            <div className="relative inline-flex items-center h-6 w-11 rounded-md transition-all duration-300">
                              <div
                                className={`absolute inset-0 rounded-md transition-colors duration-300 ${
                                  checked ? "bg-purple-600" : "bg-gray-300"
                                }`}
                              />
                              <div
                                className={`absolute bg-white h-5 w-5 rounded-sm shadow-lg transition-all duration-300 top-0.5 animate-bounceIn ${
                                  checked ? "left-5.5 scale-110" : "left-0.5"
                                }`}
                              />
                            </div>
                          )}
                        </Toggle>
                        <span className="text-sm font-medium text-gray-700">
                          Purple
                        </span>
                      </label>

                      <label className="inline-flex items-center gap-3 cursor-pointer animate-fadeIn">
                        <Toggle defaultChecked={true} as="div">
                          {({ checked }: { checked: boolean }) => (
                            <div className="relative inline-flex items-center h-6 w-11 rounded-md transition-all duration-300">
                              <div
                                className={`absolute inset-0 rounded-md transition-colors duration-300 ${
                                  checked ? "bg-red-600" : "bg-gray-300"
                                }`}
                              />
                              <div
                                className={`absolute bg-white h-5 w-5 rounded-sm shadow-lg transition-all duration-300 top-0.5 animate-bounceIn ${
                                  checked ? "left-5.5 scale-110" : "left-0.5"
                                }`}
                              />
                            </div>
                          )}
                        </Toggle>
                        <span className="text-sm font-medium text-gray-700">
                          Red
                        </span>
                      </label>

                      <label className="inline-flex items-center gap-3 cursor-pointer animate-fadeIn">
                        <Toggle defaultChecked={true} as="div">
                          {({ checked }: { checked: boolean }) => (
                            <div className="relative inline-flex items-center h-6 w-11 rounded-md transition-all duration-300">
                              <div
                                className={`absolute inset-0 rounded-md transition-colors duration-300 ${
                                  checked ? "bg-teal-600" : "bg-gray-300"
                                }`}
                              />
                              <div
                                className={`absolute bg-white h-5 w-5 rounded-sm shadow-lg transition-all duration-300 top-0.5 animate-bounceIn ${
                                  checked ? "left-5.5 scale-110" : "left-0.5"
                                }`}
                              />
                            </div>
                          )}
                        </Toggle>
                        <span className="text-sm font-medium text-gray-700">
                          Teal
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Sizes */}
                  <div>
                    <h5
                      className={`font-semibold mb-3 ${
                        isDarkMode ? "text-gray-900" : "text-white"
                      }`}
                    >
                      Different Sizes
                    </h5>
                    <div className="flex flex-wrap items-center gap-4">
                      <label className="inline-flex items-center gap-3 cursor-pointer animate-fadeIn">
                        <Toggle defaultChecked={true} as="div">
                          {({ checked }: { checked: boolean }) => (
                            <div className="relative inline-flex items-center h-5 w-9 rounded-full transition-all duration-300">
                              <div
                                className={`absolute inset-0 rounded-full transition-colors duration-300 ${
                                  checked ? "bg-blue-600" : "bg-gray-300"
                                }`}
                              />
                              <div
                                className={`absolute bg-white h-4 w-4 rounded-full shadow-lg transition-all duration-300 top-0.5 animate-bounceIn ${
                                  checked ? "left-4.5 scale-110" : "left-0.5"
                                }`}
                              />
                            </div>
                          )}
                        </Toggle>
                        <span className="text-sm font-medium text-gray-700">
                          Small
                        </span>
                      </label>

                      <label className="inline-flex items-center gap-3 cursor-pointer animate-fadeIn">
                        <Toggle defaultChecked={true} as="div">
                          {({ checked }: { checked: boolean }) => (
                            <div className="relative inline-flex items-center h-6 w-11 rounded-full transition-all duration-300">
                              <div
                                className={`absolute inset-0 rounded-full transition-colors duration-300 ${
                                  checked ? "bg-blue-600" : "bg-gray-300"
                                }`}
                              />
                              <div
                                className={`absolute bg-white h-5 w-5 rounded-full shadow-lg transition-all duration-300 top-0.5 animate-bounceIn ${
                                  checked ? "left-5.5 scale-110" : "left-0.5"
                                }`}
                              />
                            </div>
                          )}
                        </Toggle>
                        <span className="text-sm font-medium text-gray-700">
                          Medium
                        </span>
                      </label>

                      <label className="inline-flex items-center gap-3 cursor-pointer animate-fadeIn">
                        <Toggle defaultChecked={true} as="div">
                          {({ checked }: { checked: boolean }) => (
                            <div className="relative inline-flex items-center h-8 w-14 rounded-full transition-all duration-300">
                              <div
                                className={`absolute inset-0 rounded-full transition-colors duration-300 ${
                                  checked ? "bg-blue-600" : "bg-gray-300"
                                }`}
                              />
                              <div
                                className={`absolute bg-white h-6 w-6 rounded-full shadow-lg transition-all duration-300 top-1 animate-bounceIn ${
                                  checked ? "left-7.5 scale-110" : "left-1"
                                }`}
                              />
                            </div>
                          )}
                        </Toggle>
                        <span className="text-sm font-medium text-gray-700">
                          Large
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                <div
                  className={`mt-6 p-4 rounded-lg ${
                    isDarkMode ? "bg-gray-50" : "bg-gray-900/50"
                  }`}
                >
                  <p
                    className={`text-sm ${
                      isDarkMode ? "text-gray-600" : "text-gray-400"
                    }`}
                  >
                    <strong>Try it:</strong> Click any toggle to see smooth
                    animations. Both variants use the same headless Toggle
                    component with different styling.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Code Example */}
      <section
        className={`py-20 px-4 ${isDarkMode ? "bg-white" : "bg-gray-800"}`}
      >
        <div className="max-w-4xl mx-auto">
          <h3
            className={`text-3xl font-bold mb-8 text-center ${
              isDarkMode ? "text-gray-900" : "text-white"
            }`}
          >
            Quick Start
          </h3>
          <div
            className={`rounded-lg p-6 overflow-x-auto border border-gray-700 ${
              isDarkMode ? "bg-gray-900" : "bg-gray-950"
            }`}
          >
            <pre className="text-green-400 text-sm">
              <code>{`// Simple dropdown example
import { Dropdown } from '@/lib/headless';

<Dropdown>
  <Dropdown.Button>Menu</Dropdown.Button>
  <Dropdown.Items>
    <Dropdown.Item value="1">Option 1</Dropdown.Item>
    <Dropdown.Item value="2">Option 2</Dropdown.Item>
  </Dropdown.Items>
</Dropdown>

// Or use the hook for custom implementation
import { useDropdown } from '@/lib/headless';

function CustomDropdown() {
  const { isOpen, getButtonProps, getMenuProps, getItemProps } = useDropdown();

  return (
    <div>
      <button {...getButtonProps()}>Menu</button>
      {isOpen && (
        <ul {...getMenuProps()}>
          <li {...getItemProps({ value: '1' })}>Item 1</li>
          <li {...getItemProps({ value: '2' })}>Item 2</li>
        </ul>
      )}
    </div>
  );
}`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Modal Component */}
      <Modal open={isModalOpen} onOpenChange={setIsModalOpen}>
        <Modal.Overlay
          className={`fixed inset-0 z-40 ${
            isDarkMode ? "bg-black/50" : "bg-black/70"
          }`}
        />
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
          <Modal.Panel
            className={`rounded-2xl shadow-2xl max-w-md w-full p-6 relative pointer-events-auto ${
              isDarkMode ? "bg-white" : "bg-gray-800"
            }`}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className={`absolute top-4 right-4 transition-colors ${
                isDarkMode
                  ? "text-gray-400 hover:text-gray-600"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <X className="w-6 h-6" />
            </button>

            <Modal.Title
              className={`text-2xl font-bold mb-3 ${
                isDarkMode ? "text-gray-900" : "text-white"
              }`}
            >
              Welcome to Zatiq Headless UI
            </Modal.Title>

            <Modal.Description
              className={`mb-6 ${
                isDarkMode ? "text-gray-600" : "text-gray-400"
              }`}
            >
              This modal demonstrates the headless pattern. It includes focus
              trapping, ESC key handling, overlay dismissal, and body scroll
              locking - all without any built-in styling.
            </Modal.Description>

            <div className="space-y-4">
              <div
                className={`p-4 rounded-lg ${
                  isDarkMode ? "bg-blue-50" : "bg-blue-900/30"
                }`}
              >
                <h5
                  className={`font-semibold mb-2 ${
                    isDarkMode ? "text-blue-900" : "text-blue-300"
                  }`}
                >
                  Fully Accessible
                </h5>
                <p
                  className={`text-sm ${
                    isDarkMode ? "text-blue-700" : "text-blue-400"
                  }`}
                >
                  All ARIA attributes are handled automatically. Try navigating
                  with your keyboard!
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className={`flex-1 px-4 py-2 text-white rounded-lg transition-colors ${
                    isDarkMode
                      ? "bg-gray-900 hover:bg-gray-800"
                      : "bg-gray-700 hover:bg-gray-600"
                  }`}
                >
                  Got it
                </button>
                <button
                  onClick={() => alert("Learn more clicked")}
                  className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? "bg-gray-100 text-gray-900 hover:bg-gray-200"
                      : "bg-gray-700 text-gray-100 hover:bg-gray-600"
                  }`}
                >
                  Learn More
                </button>
              </div>
            </div>
          </Modal.Panel>
        </div>
      </Modal>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400 dark:text-gray-500">
            Built with ❤️ using headless component principles
          </p>
          <p className="text-gray-500 dark:text-gray-600 text-sm mt-2">
            TypeScript • React • SOLID Principles • Accessibility First
          </p>
        </div>
      </footer>
    </div>
  );
}
