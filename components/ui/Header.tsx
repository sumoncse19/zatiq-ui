import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Menu, ShoppingCart, Search, User } from "lucide-react";

/**
 * Header component variants using CVA
 * Provides flexible layout and styling options for e-commerce headers
 */
const headerVariants = cva(
  // Base styles applied to all variants
  "w-full transition-all duration-300 ease-in-out animate-slideInDown",
  {
    variants: {
      // Layout variants - how the header content is arranged
      variant: {
        "logo-left": "flex items-center justify-between px-6 py-4",
        "logo-center":
          "flex flex-col items-center justify-center px-6 py-4 gap-4",
        "logo-right":
          "flex items-center justify-between flex-row-reverse px-6 py-4",
        "full-nav": "flex flex-col px-6 py-4 gap-4",
      },
      // Visual style variants
      style: {
        white: "bg-white text-gray-900 border-b border-gray-200",
        dark: "bg-gray-900 text-white border-b border-gray-700",
        gradient: "bg-linear-to-r from-purple-600 to-blue-600 text-white",
        transparent: "bg-transparent text-gray-900 border-b border-gray-300",
      },
    },
    defaultVariants: {
      variant: "logo-left",
      style: "white",
    },
  }
);

const logoVariants = cva("font-bold tracking-tight cursor-pointer animate-fadeIn animate-delay-200", {
  variants: {
    variant: {
      "logo-left": "text-2xl",
      "logo-center": "text-3xl",
      "logo-right": "text-2xl",
      "full-nav": "text-2xl",
    },
  },
  defaultVariants: {
    variant: "logo-left",
  },
});

const navVariants = cva("flex items-center gap-6 animate-fadeIn animate-delay-400", {
  variants: {
    variant: {
      "logo-left": "flex-row",
      "logo-center": "flex-row",
      "logo-right": "flex-row",
      "full-nav": "flex-row w-full justify-between",
    },
  },
  defaultVariants: {
    variant: "logo-left",
  },
});

export interface HeaderProps extends VariantProps<typeof headerVariants> {
  /** Logo text to display */
  logoText?: string;
  /** Additional CSS classes */
  className?: string;
  /** Show navigation items */
  showNav?: boolean;
  /** Show action icons (cart, user, search) */
  showActions?: boolean;
}

/**
 * Header Component
 *
 * A highly customizable header component for e-commerce applications.
 * Supports multiple layout variants and visual styles.
 *
 * @example
 * ```tsx
 * <Header
 *   logoText="My Store"
 *   variant="logo-center"
 *   style="gradient"
 *   showNav={true}
 *   showActions={true}
 * />
 * ```
 */
export function Header({
  logoText = "Store",
  variant,
  style,
  className,
  showNav = true,
  showActions = true,
}: HeaderProps) {
  const renderNav = () => {
    if (!showNav) return null;

    const navLinks = ["Shop", "Collections", "About", "Contact"];

    return (
      <nav className={cn(navVariants({ variant }))}>
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="hover:opacity-75 transition-all duration-300 text-sm font-medium hover:scale-110 animate-fadeIn"
            >
              {link}
            </a>
          ))}
        </div>

        {showActions && (
          <div className="flex items-center gap-4">
            <button
              className="hover:opacity-75 transition-all duration-300 p-2 hover:scale-110 animate-fadeIn animate-delay-500"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              className="hover:opacity-75 transition-all duration-300 p-2 hover:scale-110 animate-fadeIn animate-delay-600"
              aria-label="User Account"
            >
              <User className="w-5 h-5" />
            </button>
            <button
              className="hover:opacity-75 transition-all duration-300 p-2 relative hover:scale-110 animate-fadeIn animate-delay-700"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                0
              </span>
            </button>
          </div>
        )}

        <button
          className="md:hidden hover:opacity-75 transition-opacity p-2"
          aria-label="Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </nav>
    );
  };

  return (
    <header className={cn(headerVariants({ variant, style }), className)}>
      <div className={cn(logoVariants({ variant }))}>{logoText}</div>
      {renderNav()}
    </header>
  );
}

export default Header;
