"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  Menu,
  Heart,
  Share2,
  Bookmark,
  Moon,
  Sun,
} from "lucide-react";
import { Dropdown, Modal, Card, Toggle } from "@/lib/headless";

const COMPONENTS = [
  {
    id: "dropdown",
    name: "Dropdown",
    description: "Accessible dropdown component with keyboard navigation",
  },
  {
    id: "modal",
    name: "Modal",
    description: "Dialog component with focus trap and portal rendering",
  },
  {
    id: "card",
    name: "Card",
    description: "Flexible card component with multiple design variants",
  },
  {
    id: "toggle",
    name: "Toggle",
    description: "Headless toggle/switch component with state management",
  },
];

export default function ComponentsPage() {
  const [selectedComponent, setSelectedComponent] = useState(COMPONENTS[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("darkMode");
      return stored ? JSON.parse(stored) : false;
    }
    return false;
  });

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const selectedComponentData = COMPONENTS.find(
    (c) => c.id === selectedComponent
  );

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-gray-50" : "bg-gray-900"
      } transition-colors`}
    >
      {/* Header */}
      <header
        className={`border-b sticky top-0 z-50 ${
          isDarkMode
            ? "bg-white border-gray-200"
            : "bg-gray-800 border-gray-700"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              href="/"
              className={`text-xl font-bold transition-colors ${
                isDarkMode
                  ? "text-gray-900 hover:text-gray-700"
                  : "text-white hover:text-gray-300"
              }`}
            >
              ← Zatiq Headless UI
            </Link>

            <div className="flex items-center gap-4">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? "bg-gray-100 hover:bg-gray-200"
                    : "bg-gray-700 hover:bg-gray-600"
                }`}
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <Moon className="w-5 h-5 text-gray-900" />
                ) : (
                  <Sun className="w-5 h-5 text-yellow-400" />
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className={`lg:hidden p-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? "bg-gray-100 hover:bg-gray-200"
                    : "bg-gray-700 hover:bg-gray-600"
                }`}
              >
                <Menu
                  className={`w-5 h-5 ${
                    isDarkMode ? "text-gray-900" : "text-white"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Left Sidebar - Component List */}
        <aside
          className={`${
            sidebarOpen ? "block" : "hidden"
          } lg:block fixed lg:sticky top-0 h-screen w-64 border-r overflow-y-auto ${
            isDarkMode
              ? "bg-white border-gray-200"
              : "bg-gray-800 border-gray-700"
          }`}
        >
          <div className="p-6">
            <h2
              className={`text-xl font-bold mb-6 ${
                isDarkMode ? "text-gray-900" : "text-white"
              }`}
            >
              Components
            </h2>

            <nav className="space-y-1">
              {COMPONENTS.map((component) => (
                <button
                  key={component.id}
                  onClick={() => {
                    setSelectedComponent(component.id);
                    setSidebarOpen(false); // Close on mobile after selection
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    selectedComponent === component.id
                      ? isDarkMode
                        ? "bg-blue-50 text-blue-600"
                        : "bg-blue-900/30 text-blue-400"
                      : isDarkMode
                      ? "text-gray-700 hover:bg-gray-50"
                      : "text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{component.name}</span>
                    {selectedComponent === component.id ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </div>
                </button>
              ))}
            </nav>

            {/* Status Badge */}
            <div className="mt-8 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/30">
              <p className="text-xs font-semibold text-blue-900 dark:text-blue-400 mb-1">
                Library Status
              </p>
              <p className="text-xs text-blue-700 dark:text-blue-500">
                {COMPONENTS.length} components available
              </p>
            </div>
          </div>
        </aside>

        {/* Right Side - Component View */}
        <main className="flex-1 p-8 lg:p-12">
          <div className="max-w-4xl mx-auto">
            {/* Component Header */}
            <div className="mb-8">
              <h1
                className={`text-4xl font-bold mb-2 ${
                  isDarkMode ? "text-gray-900" : "text-white"
                }`}
              >
                {selectedComponentData?.name}
              </h1>
              <p
                className={`text-lg ${
                  isDarkMode ? "text-gray-600" : "text-gray-400"
                }`}
              >
                {selectedComponentData?.description}
              </p>
            </div>

            {/* Component Content */}
            {selectedComponent === "dropdown" && (
              <DropdownDemo isDarkMode={isDarkMode} />
            )}
            {selectedComponent === "modal" && (
              <ModalDemo isDarkMode={isDarkMode} />
            )}
            {selectedComponent === "card" && (
              <CardDemo isDarkMode={isDarkMode} />
            )}
            {selectedComponent === "toggle" && (
              <ToggleDemo isDarkMode={isDarkMode} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

// Dropdown Demo Component
function DropdownDemo({ isDarkMode }: { isDarkMode: boolean }) {
  return (
    <div className="space-y-8">
      {/* Installation */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Installation
        </h2>
        <div
          className={`p-4 rounded-lg ${
            isDarkMode ? "bg-gray-900" : "bg-gray-950"
          }`}
        >
          <code className="text-green-400 text-sm">
            {`import { Dropdown } from '@/lib/headless';`}
          </code>
        </div>
      </section>

      {/* Basic Usage */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Basic Usage
        </h2>
        <div
          className={`p-8 border rounded-lg ${
            isDarkMode
              ? "bg-white border-gray-200"
              : "bg-gray-800 border-gray-700"
          }`}
        >
          <Dropdown>
            <Dropdown.Button
              className={`px-4 py-2 text-white rounded-lg transition-colors flex items-center gap-2 ${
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
                Delete
              </Dropdown.Item>
            </Dropdown.Items>
          </Dropdown>
        </div>
      </section>

      {/* Code Example */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Code Example
        </h2>
        <div
          className={`p-6 rounded-lg overflow-x-auto ${
            isDarkMode ? "bg-gray-900" : "bg-gray-950"
          }`}
        >
          <pre className="text-green-400 text-sm">
            <code>{`<Dropdown>
  <Dropdown.Button>Options</Dropdown.Button>
  <Dropdown.Items>
    <Dropdown.Item>Edit</Dropdown.Item>
    <Dropdown.Item>Duplicate</Dropdown.Item>
    <Dropdown.Item>Delete</Dropdown.Item>
  </Dropdown.Items>
</Dropdown>`}</code>
          </pre>
        </div>
      </section>

      {/* Props */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Props
        </h2>
        <div
          className={`border rounded-lg overflow-hidden ${
            isDarkMode ? "border-gray-200" : "border-gray-700"
          }`}
        >
          <table className="w-full">
            <thead className={isDarkMode ? "bg-gray-50" : "bg-gray-800"}>
              <tr>
                <th
                  className={`px-4 py-2 text-left text-sm font-semibold ${
                    isDarkMode ? "text-gray-900" : "text-white"
                  }`}
                >
                  Prop
                </th>
                <th
                  className={`px-4 py-2 text-left text-sm font-semibold ${
                    isDarkMode ? "text-gray-900" : "text-white"
                  }`}
                >
                  Type
                </th>
                <th
                  className={`px-4 py-2 text-left text-sm font-semibold ${
                    isDarkMode ? "text-gray-900" : "text-white"
                  }`}
                >
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                className={
                  isDarkMode
                    ? "border-t border-gray-200"
                    : "border-t border-gray-700"
                }
              >
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-900" : "text-gray-300"
                  }`}
                >
                  <code>open</code>
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  boolean
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Controlled open state
                </td>
              </tr>
              <tr
                className={
                  isDarkMode
                    ? "border-t border-gray-200"
                    : "border-t border-gray-700"
                }
              >
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-900" : "text-gray-300"
                  }`}
                >
                  <code>onSelect</code>
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  function
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Called when an item is selected
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

// Modal Demo Component
function ModalDemo({ isDarkMode }: { isDarkMode: boolean }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-8">
      {/* Installation */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Installation
        </h2>
        <div
          className={`p-4 rounded-lg ${
            isDarkMode ? "bg-gray-900" : "bg-gray-950"
          }`}
        >
          <code className="text-green-400 text-sm">
            {`import { Modal } from '@/lib/headless';`}
          </code>
        </div>
      </section>

      {/* Basic Usage */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Basic Usage
        </h2>
        <div
          className={`p-8 border rounded-lg ${
            isDarkMode
              ? "bg-white border-gray-200"
              : "bg-gray-800 border-gray-700"
          }`}
        >
          <button
            onClick={() => setIsOpen(true)}
            className={`px-6 py-3 text-white rounded-lg transition-colors ${
              isDarkMode
                ? "bg-gray-900 hover:bg-gray-800"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            Open Modal
          </button>
        </div>

        <Modal open={isOpen} onOpenChange={setIsOpen}>
          <Modal.Overlay
            className={`fixed inset-0 z-40 ${
              isDarkMode ? "bg-black/50" : "bg-black/70"
            }`}
          />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
            <Modal.Panel
              className={`rounded-2xl shadow-2xl max-w-md w-full p-6 pointer-events-auto ${
                isDarkMode ? "bg-white" : "bg-gray-800"
              }`}
            >
              <Modal.Title
                className={`text-2xl font-bold mb-3 ${
                  isDarkMode ? "text-gray-900" : "text-white"
                }`}
              >
                Modal Title
              </Modal.Title>
              <Modal.Description
                className={`mb-6 ${
                  isDarkMode ? "text-gray-600" : "text-gray-400"
                }`}
              >
                This is a modal dialog with accessibility features built-in.
              </Modal.Description>
              <button
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2 text-white rounded-lg transition-colors ${
                  isDarkMode
                    ? "bg-gray-900 hover:bg-gray-800"
                    : "bg-gray-700 hover:bg-gray-600"
                }`}
              >
                Close
              </button>
            </Modal.Panel>
          </div>
        </Modal>
      </section>

      {/* Code Example */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Code Example
        </h2>
        <div
          className={`p-6 rounded-lg overflow-x-auto ${
            isDarkMode ? "bg-gray-900" : "bg-gray-950"
          }`}
        >
          <pre className="text-green-400 text-sm">
            <code>{`<Modal open={isOpen} onOpenChange={setIsOpen}>
  <Modal.Overlay />
  <Modal.Panel>
    <Modal.Title>Title</Modal.Title>
    <Modal.Description>Description</Modal.Description>
    <button onClick={() => setIsOpen(false)}>Close</button>
  </Modal.Panel>
</Modal>`}</code>
          </pre>
        </div>
      </section>

      {/* Features */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Features
        </h2>
        <ul
          className={`space-y-2 ${
            isDarkMode ? "text-gray-600" : "text-gray-400"
          }`}
        >
          <li>• Portal rendering to document.body</li>
          <li>• Focus trap within modal</li>
          <li>• Body scroll lock when open</li>
          <li>• ESC key to close</li>
          <li>• Click overlay to dismiss</li>
          <li>• Full ARIA attributes</li>
        </ul>
      </section>
    </div>
  );
}

// Card Demo Component
function CardDemo({ isDarkMode }: { isDarkMode: boolean }) {
  const [selectedVariant, setSelectedVariant] = useState<
    "default" | "elevated" | "outlined"
  >("default");

  const codeExamples = {
    default: `<Card 
  variant="default" 
  className="rounded-lg border overflow-hidden ${
    isDarkMode ? "border-gray-900 bg-white" : "border-gray-600 bg-gray-800"
  }"
>
  <Card.Image 
    src="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba" 
    alt="Card image"
    className="w-full h-48 object-cover"
  />
  <Card.Header className="p-6">
    <Card.Title className="${isDarkMode ? "text-gray-900" : "text-white"}">
      Default Card
    </Card.Title>
    <Card.Description className="${
      isDarkMode ? "text-gray-600" : "text-gray-400"
    }">
      Simple card with clean, minimalist design.
    </Card.Description>
  </Card.Header>
  <Card.Content className="px-6 pb-4">
    <p className="${isDarkMode ? "text-gray-700" : "text-gray-300"}">
      Perfect for showcasing content with minimal styling.
    </p>
  </Card.Content>
  <Card.Footer className="px-6 pb-6">
    <button className="${
      isDarkMode
        ? "bg-blue-600 hover:bg-blue-700 text-white"
        : "bg-blue-500 hover:bg-blue-600 text-white"
    } px-4 py-2 rounded-lg">
      Get Started
    </button>
  </Card.Footer>
</Card>`,
    elevated: `<Card 
  variant="elevated" 
  className="rounded-xl overflow-hidden shadow-xl ${
    isDarkMode ? "bg-white" : "bg-gray-800"
  }"
>
  <Card.Image 
    src="https://images.unsplash.com/photo-1682687220063-4742bd7fd538" 
    alt="Card image"
    className="w-full h-48 object-cover"
  />
  <Card.Header className="p-6">
    <Card.Title className="${isDarkMode ? "text-gray-900" : "text-white"}">
      Elevated Card
    </Card.Title>
    <Card.Description className="${
      isDarkMode ? "text-gray-600" : "text-gray-400"
    }">
      Card with elevated shadow for emphasis.
    </Card.Description>
  </Card.Header>
  <Card.Content className="px-6 pb-4">
    <p className="${isDarkMode ? "text-gray-700" : "text-gray-300"}">
      Elevated design with stronger shadows for premium feel.
    </p>
  </Card.Content>
  <Card.Footer className="px-6 pb-6 flex gap-2">
    <button className="p-2 rounded-lg ${
      isDarkMode
        ? "hover:bg-gray-100 text-gray-700"
        : "hover:bg-gray-700 text-gray-300"
    }">
      <Heart className="w-5 h-5" />
    </button>
    <button className="p-2 rounded-lg ${
      isDarkMode
        ? "hover:bg-gray-100 text-gray-700"
        : "hover:bg-gray-700 text-gray-300"
    }">
      <Share2 className="w-5 h-5" />
    </button>
    <button className="p-2 rounded-lg ${
      isDarkMode
        ? "hover:bg-gray-100 text-gray-700"
        : "hover:bg-gray-700 text-gray-300"
    }">
      <Bookmark className="w-5 h-5" />
    </button>
  </Card.Footer>
</Card>`,
    outlined: `<Card 
  variant="outlined" 
  className="rounded-lg overflow-hidden border-2 transition-all hover:shadow-lg ${
    isDarkMode
      ? "border-gray-900 hover:border-blue-600"
      : "border-gray-600 hover:border-blue-400"
  }"
>
  <div className="relative">
    <Card.Image 
      src="https://images.unsplash.com/photo-1557682224-5b8590cd9ec5" 
      alt="Card image"
      className="w-full h-48 object-cover"
    />
    <div className="absolute top-4 right-4">
      <span className="${
        isDarkMode ? "bg-blue-600" : "bg-blue-500"
      } text-white px-3 py-1 rounded-full text-xs font-semibold">
        Featured
      </span>
    </div>
  </div>
  <Card.Header className="p-6">
    <Card.Title className="${isDarkMode ? "text-gray-900" : "text-white"}">
      Outlined Card
    </Card.Title>
    <Card.Description className="${
      isDarkMode ? "text-gray-600" : "text-gray-400"
    }">
      Bold outlined card with hover effects.
    </Card.Description>
  </Card.Header>
  <Card.Content className="px-6 pb-4">
    <p className="${isDarkMode ? "text-gray-700" : "text-gray-300"}">
      Strong borders with interactive hover states for better UX.
    </p>
  </Card.Content>
  <Card.Footer className="px-6 pb-6">
    <button className="w-full px-4 py-2 rounded-lg ${
      isDarkMode
        ? "bg-blue-600 hover:bg-blue-700"
        : "bg-blue-500 hover:bg-blue-600"
    } text-white">
      Learn More
    </button>
  </Card.Footer>
</Card>`,
  };

  return (
    <div className="space-y-8">
      {/* Installation */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Installation
        </h2>
        <div
          className={`p-4 rounded-lg ${
            isDarkMode ? "bg-gray-900" : "bg-gray-950"
          }`}
        >
          <code className="text-green-400 text-sm">
            {`import { Card } from '@/lib/headless';`}
          </code>
        </div>
      </section>

      {/* Card Selector */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Select Card Variant
        </h2>
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setSelectedVariant("default")}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              selectedVariant === "default"
                ? isDarkMode
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-blue-500 text-white shadow-lg"
                : isDarkMode
                ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            Default
          </button>
          <button
            onClick={() => setSelectedVariant("elevated")}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              selectedVariant === "elevated"
                ? isDarkMode
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-blue-500 text-white shadow-lg"
                : isDarkMode
                ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            Elevated
          </button>
          <button
            onClick={() => setSelectedVariant("outlined")}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              selectedVariant === "outlined"
                ? isDarkMode
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-blue-500 text-white shadow-lg"
                : isDarkMode
                ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            Outlined
          </button>
        </div>
      </section>

      {/* Selected Card Preview */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Preview
        </h2>
        <p className={`mb-6 ${isDarkMode ? "text-gray-600" : "text-gray-400"}`}>
          {selectedVariant === "default" &&
            "Simple card with clean, minimalist design. Perfect for basic content display."}
          {selectedVariant === "elevated" &&
            "Card with elevated shadow for emphasis and depth. Great for featured content."}
          {selectedVariant === "outlined" &&
            "Bold outlined card with hover effects. Perfect for interactive elements."}
        </p>

        <div className="max-w-md mx-auto">
          {/* Default Card */}
          {selectedVariant === "default" && (
            <Card
              variant="default"
              className={`rounded-lg overflow-hidden ${
                isDarkMode
                  ? "bg-white border border-gray-200"
                  : "bg-gray-800 border border-gray-700"
              }`}
            >
              <Card.Image
                src="https://images.unsplash.com/photo-1557683316-973673baf926?w=400&h=200&fit=crop"
                alt="Default card"
                className="w-full h-48 object-cover"
              />
              <Card.Header className="p-6">
                <Card.Title
                  className={`text-xl font-bold mb-2 ${
                    isDarkMode ? "text-gray-900" : "text-white"
                  }`}
                >
                  Default Card
                </Card.Title>
                <Card.Description
                  className={`text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Simple card with image, title, and description. Perfect for
                  basic content display.
                </Card.Description>
              </Card.Header>
              <Card.Content className="px-6 pb-4">
                <p
                  className={`text-sm ${
                    isDarkMode ? "text-gray-700" : "text-gray-300"
                  }`}
                >
                  This is the default card variant with a clean, minimalist
                  design.
                </p>
              </Card.Content>
              <Card.Footer className="px-6 pb-6 flex gap-2">
                <button
                  className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? "bg-gray-900 text-white hover:bg-gray-800"
                      : "bg-gray-700 text-white hover:bg-gray-600"
                  }`}
                >
                  Action
                </button>
              </Card.Footer>
            </Card>
          )}

          {/* Elevated Card */}
          {selectedVariant === "elevated" && (
            <Card
              variant="elevated"
              className={`rounded-xl overflow-hidden shadow-xl ${
                isDarkMode ? "bg-white" : "bg-gray-800"
              }`}
            >
              <Card.Image
                src="https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=400&h=200&fit=crop"
                alt="Elevated card"
                className="w-full h-48 object-cover"
              />
              <Card.Header className="p-6">
                <Card.Title
                  className={`text-xl font-bold mb-2 ${
                    isDarkMode ? "text-gray-900" : "text-white"
                  }`}
                >
                  Elevated Card
                </Card.Title>
                <Card.Description
                  className={`text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Card with elevated shadow for emphasis and depth. Great for
                  featured content.
                </Card.Description>
              </Card.Header>
              <Card.Content className="px-6 pb-4">
                <p
                  className={`text-sm ${
                    isDarkMode ? "text-gray-700" : "text-gray-300"
                  }`}
                >
                  Elevated design with stronger shadows for visual hierarchy.
                </p>
              </Card.Content>
              <Card.Footer className="px-6 pb-6 flex gap-2">
                <button
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? "hover:bg-gray-100 text-gray-700"
                      : "hover:bg-gray-700 text-gray-300"
                  }`}
                >
                  <Heart className="w-5 h-5" />
                </button>
                <button
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? "hover:bg-gray-100 text-gray-700"
                      : "hover:bg-gray-700 text-gray-300"
                  }`}
                >
                  <Share2 className="w-5 h-5" />
                </button>
                <button
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? "hover:bg-gray-100 text-gray-700"
                      : "hover:bg-gray-700 text-gray-300"
                  }`}
                >
                  <Bookmark className="w-5 h-5" />
                </button>
              </Card.Footer>
            </Card>
          )}

          {/* Outlined Card */}
          {selectedVariant === "outlined" && (
            <Card
              variant="outlined"
              className={`rounded-lg overflow-hidden border-2 transition-all hover:shadow-lg ${
                isDarkMode
                  ? "border-gray-900 hover:border-blue-600"
                  : "border-gray-600 hover:border-blue-400"
              }`}
            >
              <div className="relative">
                <Card.Image
                  src="https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=400&h=200&fit=crop"
                  alt="Outlined card"
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      isDarkMode
                        ? "bg-blue-600 text-white"
                        : "bg-blue-500 text-white"
                    }`}
                  >
                    Featured
                  </span>
                </div>
              </div>
              <Card.Header className="p-6">
                <Card.Title
                  className={`text-xl font-bold mb-2 ${
                    isDarkMode ? "text-gray-900" : "text-white"
                  }`}
                >
                  Outlined Card
                </Card.Title>
                <Card.Description
                  className={`text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Bold outlined card with hover effects. Perfect for interactive
                  elements.
                </Card.Description>
              </Card.Header>
              <Card.Content className="px-6 pb-4">
                <p
                  className={`text-sm ${
                    isDarkMode ? "text-gray-700" : "text-gray-300"
                  }`}
                >
                  Strong borders with interactive hover states for better UX.
                </p>
              </Card.Content>
              <Card.Footer className="px-6 pb-6">
                <button
                  className={`w-full px-4 py-2 rounded-lg transition-colors font-medium ${
                    isDarkMode
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-blue-500 text-white hover:bg-blue-600"
                  }`}
                >
                  Learn More
                </button>
              </Card.Footer>
            </Card>
          )}
        </div>
      </section>

      {/* Code Example */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Code Example
        </h2>
        <div
          className={`p-6 rounded-lg overflow-x-auto ${
            isDarkMode ? "bg-gray-900" : "bg-gray-950"
          }`}
        >
          <pre className="text-green-400 text-sm">
            <code>{codeExamples[selectedVariant]}</code>
          </pre>
        </div>
      </section>

      {/* Props */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Props
        </h2>
        <div
          className={`border rounded-lg overflow-hidden ${
            isDarkMode ? "border-gray-200" : "border-gray-700"
          }`}
        >
          <table className="w-full">
            <thead className={isDarkMode ? "bg-gray-50" : "bg-gray-800"}>
              <tr>
                <th
                  className={`px-4 py-2 text-left text-sm font-semibold ${
                    isDarkMode ? "text-gray-900" : "text-white"
                  }`}
                >
                  Prop
                </th>
                <th
                  className={`px-4 py-2 text-left text-sm font-semibold ${
                    isDarkMode ? "text-gray-900" : "text-white"
                  }`}
                >
                  Type
                </th>
                <th
                  className={`px-4 py-2 text-left text-sm font-semibold ${
                    isDarkMode ? "text-gray-900" : "text-white"
                  }`}
                >
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                className={
                  isDarkMode
                    ? "border-t border-gray-200"
                    : "border-t border-gray-700"
                }
              >
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-900" : "text-gray-300"
                  }`}
                >
                  <code>variant</code>
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  &quot;default&quot; | &quot;elevated&quot; |
                  &quot;outlined&quot;
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Visual style variant
                </td>
              </tr>
              <tr
                className={
                  isDarkMode
                    ? "border-t border-gray-200"
                    : "border-t border-gray-700"
                }
              >
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-900" : "text-gray-300"
                  }`}
                >
                  <code>as</code>
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  ElementType
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Render as different element
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

// Toggle Switch Component with variant and size props
interface ToggleSwitchProps {
  variant?: "round" | "square";
  size?: "sm" | "md" | "lg";
  colorScheme?: string;
  defaultChecked?: boolean;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  labelPosition?: "left" | "right";
}

function ToggleSwitch({
  variant = "round",
  size = "md",
  colorScheme = "blue",
  defaultChecked,
  checked,
  onChange,
  disabled = false,
  label,
  labelPosition = "right",
}: ToggleSwitchProps) {
  // Size configurations
  const sizeConfig = {
    sm: {
      container: "h-5 w-9",
      thumb: "h-4 w-4 top-0.5",
      thumbChecked: "left-4.5",
      thumbUnchecked: "left-0.5",
    },
    md: {
      container: "h-6 w-11",
      thumb: "h-5 w-5 top-0.5",
      thumbChecked: "left-5.5",
      thumbUnchecked: "left-0.5",
    },
    lg: {
      container: "h-8 w-14",
      thumb: "h-6 w-6 top-1",
      thumbChecked: "left-7.5",
      thumbUnchecked: "left-1",
    },
  };

  // Color scheme configurations
  const colorSchemes: Record<string, { checked: string; unchecked: string }> = {
    blue: { checked: "bg-blue-600", unchecked: "bg-gray-300" },
    green: { checked: "bg-green-600", unchecked: "bg-gray-300" },
    purple: { checked: "bg-purple-600", unchecked: "bg-gray-300" },
    pink: { checked: "bg-pink-600", unchecked: "bg-gray-300" },
    orange: { checked: "bg-orange-600", unchecked: "bg-gray-300" },
    red: { checked: "bg-red-600", unchecked: "bg-gray-300" },
    teal: { checked: "bg-teal-600", unchecked: "bg-gray-300" },
    amber: { checked: "bg-amber-600", unchecked: "bg-gray-300" },
  };

  const config = sizeConfig[size];
  const colors = colorSchemes[colorScheme] || colorSchemes.blue;
  const borderRadius = variant === "round" ? "rounded-full" : "rounded-md";
  const thumbRadius = variant === "round" ? "rounded-full" : "rounded-sm";

  const renderToggle = (isChecked: boolean) => (
    <div
      className={`relative inline-flex items-center ${config.container} ${borderRadius} transition-all duration-300 ease-in-out animate-fadeIn cursor-pointer`}
    >
      {/* Track */}
      <div
        className={`absolute inset-0 ${borderRadius} transition-colors duration-300 ${
          isChecked ? colors.checked : colors.unchecked
        }`}
      />

      {/* Thumb */}
      <div
        className={`absolute bg-white ${config.thumb} ${thumbRadius} shadow-lg transition-all duration-300 ease-in-out animate-bounceIn ${
          isChecked
            ? `${config.thumbChecked} scale-110`
            : config.thumbUnchecked
        }`}
      />
    </div>
  );

  if (!label) {
    return (
      <Toggle
        checked={checked}
        defaultChecked={defaultChecked}
        onChange={onChange}
        disabled={disabled}
        as="div"
      >
        {({ checked }: { checked: boolean }) => renderToggle(checked)}
      </Toggle>
    );
  }

  return (
    <label className="inline-flex items-center gap-3 cursor-pointer animate-fadeIn">
      {labelPosition === "left" && (
        <span className="text-sm font-medium text-gray-700">{label}</span>
      )}

      <Toggle
        checked={checked}
        defaultChecked={defaultChecked}
        onChange={onChange}
        disabled={disabled}
        as="div"
      >
        {({ checked }: { checked: boolean }) => renderToggle(checked)}
      </Toggle>

      {labelPosition === "right" && (
        <span className="text-sm font-medium text-gray-700">{label}</span>
      )}
    </label>
  );
}

// Toggle Demo Component
function ToggleDemo({ isDarkMode }: { isDarkMode: boolean }) {
  return (
    <div className="space-y-8">
      {/* Installation */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Installation
        </h2>
        <div
          className={`p-4 rounded-lg ${
            isDarkMode ? "bg-gray-900" : "bg-gray-950"
          }`}
        >
          <code className="text-green-400 text-sm">
            {`import { Toggle } from '@/lib/headless';`}
          </code>
        </div>
      </section>

      {/* Basic Usage */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Basic Usage
        </h2>
        <div
          className={`p-8 border rounded-lg ${
            isDarkMode
              ? "bg-white border-gray-200"
              : "bg-gray-800 border-gray-700"
          }`}
        >
          <div className="space-y-6">
            {/* Round Variants */}
            <div>
              <h3
                className={`text-lg font-semibold mb-4 ${
                  isDarkMode ? "text-gray-900" : "text-white"
                }`}
              >
                Round Variants
              </h3>
              <div className="flex flex-wrap gap-6">
                <ToggleSwitch
                  variant="round"
                  colorScheme="blue"
                  defaultChecked={true}
                  label="Blue"
                />
                <ToggleSwitch
                  variant="round"
                  colorScheme="green"
                  defaultChecked={false}
                  label="Green"
                />
                <ToggleSwitch
                  variant="round"
                  colorScheme="purple"
                  defaultChecked={true}
                  label="Purple"
                />
              </div>
            </div>

            {/* Square Variants */}
            <div>
              <h3
                className={`text-lg font-semibold mb-4 ${
                  isDarkMode ? "text-gray-900" : "text-white"
                }`}
              >
                Square Variants
              </h3>
              <div className="flex flex-wrap gap-6">
                <ToggleSwitch
                  variant="square"
                  colorScheme="purple"
                  defaultChecked={true}
                  label="Purple"
                />
                <ToggleSwitch
                  variant="square"
                  colorScheme="red"
                  defaultChecked={false}
                  label="Red"
                />
                <ToggleSwitch
                  variant="square"
                  colorScheme="teal"
                  defaultChecked={true}
                  label="Teal"
                />
              </div>
            </div>

            {/* Size Variants */}
            <div>
              <h3
                className={`text-lg font-semibold mb-4 ${
                  isDarkMode ? "text-gray-900" : "text-white"
                }`}
              >
                Size Variants
              </h3>
              <div className="flex flex-wrap items-center gap-6">
                <ToggleSwitch
                  size="sm"
                  colorScheme="blue"
                  defaultChecked={true}
                  label="Small"
                />
                <ToggleSwitch
                  size="md"
                  colorScheme="blue"
                  defaultChecked={true}
                  label="Medium"
                />
                <ToggleSwitch
                  size="lg"
                  colorScheme="blue"
                  defaultChecked={true}
                  label="Large"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Code Example */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Code Example
        </h2>
        <div
          className={`p-6 rounded-lg overflow-x-auto ${
            isDarkMode ? "bg-gray-900" : "bg-gray-950"
          }`}
        >
          <pre className="text-green-400 text-sm">
            <code>{`// Create a reusable ToggleSwitch component with variant and size props
interface ToggleSwitchProps {
  variant?: "round" | "square";
  size?: "sm" | "md" | "lg";
  colorScheme?: string;
  defaultChecked?: boolean;
  label?: string;
}

// Round variant
<ToggleSwitch
  variant="round"
  colorScheme="blue"
  size="md"
  defaultChecked={true}
  label="Enable Feature"
/>

// Square variant
<ToggleSwitch
  variant="square"
  colorScheme="purple"
  size="md"
  defaultChecked={false}
  label="Dark Mode"
/>

// Different sizes
<ToggleSwitch variant="round" size="sm" colorScheme="green" />
<ToggleSwitch variant="round" size="md" colorScheme="blue" />
<ToggleSwitch variant="round" size="lg" colorScheme="purple" />

// Using headless Toggle directly for custom styling
<Toggle defaultChecked={true} as="div">
  {({ checked }) => (
    <div className={\`relative inline-flex items-center h-6 w-11
                     \${checked ? "rounded-full" : "rounded-md"}\`}>
      <div className={\`absolute inset-0 transition-colors
                       \${checked ? "bg-blue-600" : "bg-gray-300"}
                       \${checked ? "rounded-full" : "rounded-md"}\`} />
      <div className={\`absolute bg-white h-5 w-5 top-0.5
                       rounded-full shadow-lg transition-all
                       \${checked ? "left-5.5" : "left-0.5"}\`} />
    </div>
  )}
</Toggle>`}</code>
          </pre>
        </div>
      </section>

      {/* Props */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Props
        </h2>
        <div
          className={`border rounded-lg overflow-hidden ${
            isDarkMode ? "border-gray-200" : "border-gray-700"
          }`}
        >
          <table className="w-full">
            <thead className={isDarkMode ? "bg-gray-50" : "bg-gray-800"}>
              <tr>
                <th
                  className={`px-4 py-2 text-left text-sm font-semibold ${
                    isDarkMode ? "text-gray-900" : "text-white"
                  }`}
                >
                  Prop
                </th>
                <th
                  className={`px-4 py-2 text-left text-sm font-semibold ${
                    isDarkMode ? "text-gray-900" : "text-white"
                  }`}
                >
                  Type
                </th>
                <th
                  className={`px-4 py-2 text-left text-sm font-semibold ${
                    isDarkMode ? "text-gray-900" : "text-white"
                  }`}
                >
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                className={
                  isDarkMode
                    ? "border-t border-gray-200"
                    : "border-t border-gray-700"
                }
              >
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-900" : "text-gray-300"
                  }`}
                >
                  <code>variant</code>
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  &quot;round&quot; | &quot;square&quot;
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Toggle shape variant (default: &quot;round&quot;)
                </td>
              </tr>
              <tr
                className={
                  isDarkMode
                    ? "border-t border-gray-200"
                    : "border-t border-gray-700"
                }
              >
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-900" : "text-gray-300"
                  }`}
                >
                  <code>size</code>
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  &quot;sm&quot; | &quot;md&quot; | &quot;lg&quot;
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Toggle size (default: &quot;md&quot;)
                </td>
              </tr>
              <tr
                className={
                  isDarkMode
                    ? "border-t border-gray-200"
                    : "border-t border-gray-700"
                }
              >
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-900" : "text-gray-300"
                  }`}
                >
                  <code>colorScheme</code>
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  string
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Color scheme (blue, green, purple, pink, orange, red, teal, amber)
                </td>
              </tr>
              <tr
                className={
                  isDarkMode
                    ? "border-t border-gray-200"
                    : "border-t border-gray-700"
                }
              >
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-900" : "text-gray-300"
                  }`}
                >
                  <code>checked</code>
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  boolean
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Controlled checked state
                </td>
              </tr>
              <tr
                className={
                  isDarkMode
                    ? "border-t border-gray-200"
                    : "border-t border-gray-700"
                }
              >
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-900" : "text-gray-300"
                  }`}
                >
                  <code>defaultChecked</code>
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  boolean
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Default checked state (uncontrolled)
                </td>
              </tr>
              <tr
                className={
                  isDarkMode
                    ? "border-t border-gray-200"
                    : "border-t border-gray-700"
                }
              >
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-900" : "text-gray-300"
                  }`}
                >
                  <code>onChange</code>
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  (checked: boolean) =&gt; void
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Called when toggle state changes
                </td>
              </tr>
              <tr
                className={
                  isDarkMode
                    ? "border-t border-gray-200"
                    : "border-t border-gray-700"
                }
              >
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-900" : "text-gray-300"
                  }`}
                >
                  <code>disabled</code>
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  boolean
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Whether the toggle is disabled
                </td>
              </tr>
              <tr
                className={
                  isDarkMode
                    ? "border-t border-gray-200"
                    : "border-t border-gray-700"
                }
              >
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-900" : "text-gray-300"
                  }`}
                >
                  <code>label</code>
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  string
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Optional label text
                </td>
              </tr>
              <tr
                className={
                  isDarkMode
                    ? "border-t border-gray-200"
                    : "border-t border-gray-700"
                }
              >
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-900" : "text-gray-300"
                  }`}
                >
                  <code>labelPosition</code>
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  &quot;left&quot; | &quot;right&quot;
                </td>
                <td
                  className={`px-4 py-2 text-sm ${
                    isDarkMode ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  Label position (default: &quot;right&quot;)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Features */}
      <section>
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDarkMode ? "text-gray-900" : "text-white"
          }`}
        >
          Features
        </h2>
        <ul
          className={`space-y-2 ${
            isDarkMode ? "text-gray-600" : "text-gray-400"
          }`}
        >
          <li>• Two shape variants: round and square</li>
          <li>• Three size options: small, medium, and large</li>
          <li>• Multiple color schemes (blue, green, purple, pink, orange, red, teal, amber)</li>
          <li>• Controlled and uncontrolled modes</li>
          <li>• Polymorphic component (render as any element)</li>
          <li>• Render prop pattern for full styling control</li>
          <li>• Built-in ARIA attributes for accessibility</li>
          <li>• Keyboard support (Space/Enter to toggle)</li>
          <li>• Smooth animations with tw-animate-css</li>
        </ul>
      </section>
    </div>
  );
}
