import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ArrowRight, Play } from "lucide-react";

/**
 * Hero Section component variants using CVA
 * Provides flexible layout and styling options for hero sections
 */
const heroVariants = cva(
  // Base styles applied to all variants
  "w-full transition-all duration-300 ease-in-out overflow-hidden",
  {
    variants: {
      // Layout variants - how the hero content is arranged
      variant: {
        "center-aligned":
          "flex flex-col items-center justify-center text-center px-6 py-24 min-h-[500px]",
        "left-aligned":
          "flex flex-col items-start justify-center text-left px-6 py-24 min-h-[500px]",
        "split-content":
          "grid grid-cols-1 md:grid-cols-2 gap-8 px-6 py-24 min-h-[500px] items-center",
        "image-background":
          "relative flex flex-col items-center justify-center text-center px-6 py-32 min-h-[600px]",
      },
      // Visual style variants
      style: {
        light: "bg-gray-50 text-gray-900",
        dark: "bg-gray-900 text-white",
        gradient:
          "bg-linear-to-br from-blue-500 via-purple-500 to-pink-500 text-white",
        "brand-color": "bg-blue-600 text-white",
      },
    },
    defaultVariants: {
      variant: "center-aligned",
      style: "light",
    },
  }
);

const titleVariants = cva(
  "font-bold tracking-tight leading-tight mb-4 transition-all animate-fadeInUp animate-delay-200",
  {
    variants: {
      variant: {
        "center-aligned": "text-4xl md:text-6xl max-w-4xl",
        "left-aligned": "text-4xl md:text-6xl max-w-2xl",
        "split-content": "text-3xl md:text-5xl",
        "image-background": "text-5xl md:text-7xl max-w-4xl",
      },
    },
    defaultVariants: {
      variant: "center-aligned",
    },
  }
);

const subtitleVariants = cva(
  "text-lg md:text-xl opacity-90 leading-relaxed mb-8 transition-all animate-fadeInUp animate-delay-400",
  {
    variants: {
      variant: {
        "center-aligned": "max-w-2xl",
        "left-aligned": "max-w-xl",
        "split-content": "max-w-lg",
        "image-background": "max-w-2xl text-xl md:text-2xl",
      },
    },
    defaultVariants: {
      variant: "center-aligned",
    },
  }
);

export interface HeroSectionProps extends VariantProps<typeof heroVariants> {
  /** Main heading text */
  title?: string;
  /** Subheading text */
  subtitle?: string;
  /** Primary CTA button text */
  ctaText?: string;
  /** Secondary CTA button text */
  secondaryCtaText?: string;
  /** Additional CSS classes */
  className?: string;
  /** Show decorative elements */
  showDecorations?: boolean;
}

/**
 * HeroSection Component
 *
 * A highly customizable hero section component for e-commerce applications.
 * Supports multiple layout variants and visual styles with CTAs.
 *
 * @example
 * ```tsx
 * <HeroSection
 *   title="Welcome to Our Store"
 *   subtitle="Discover amazing products"
 *   variant="center-aligned"
 *   style="gradient"
 *   ctaText="Shop Now"
 *   secondaryCtaText="Learn More"
 * />
 * ```
 */
export function HeroSection({
  title = "Welcome to Our Store",
  subtitle = "Discover amazing products",
  variant,
  style,
  ctaText = "Shop Now",
  secondaryCtaText = "Learn More",
  className,
  showDecorations = true,
}: HeroSectionProps) {
  const renderCTAs = () => (
    <div className="flex flex-col sm:flex-row gap-4 items-center animate-fadeInUp animate-delay-600">
      <button
        className={cn(
          "px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 hover:scale-110 active:scale-95 hover:shadow-lg",
          style === "light" && "bg-gray-900 text-white hover:bg-gray-800",
          style === "dark" && "bg-white text-gray-900 hover:bg-gray-100",
          (style === "gradient" || style === "brand-color") &&
            "bg-white text-gray-900 hover:bg-gray-100"
        )}
      >
        {ctaText}
        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
      </button>
      <button
        className={cn(
          "px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 border-2 hover:scale-110 active:scale-95 hover:shadow-lg",
          style === "light" &&
            "border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white",
          style === "dark" &&
            "border-white text-white hover:bg-white hover:text-gray-900",
          (style === "gradient" || style === "brand-color") &&
            "border-white text-white hover:bg-white hover:text-gray-900"
        )}
      >
        <Play className="w-5 h-5" />
        {secondaryCtaText}
      </button>
    </div>
  );

  const renderContent = () => (
    <>
      <h1 className={cn(titleVariants({ variant }))}>{title}</h1>
      <p className={cn(subtitleVariants({ variant }))}>{subtitle}</p>
      {renderCTAs()}
    </>
  );

  const renderImagePlaceholder = () => (
    <div
      className={cn(
        "rounded-2xl overflow-hidden shadow-2xl animate-fadeInRight animate-delay-400 hover:scale-105 transition-transform duration-500",
        variant === "split-content" && "order-first md:order-last"
      )}
    >
      <div className="aspect-square bg-linear-to-br from-purple-400 to-blue-400 flex items-center justify-center">
        <div className="text-white/30 text-6xl font-bold animate-pulse">IMAGE</div>
      </div>
    </div>
  );

  return (
    <section className={cn(heroVariants({ variant, style }), className)}>
      {/* Background decoration for image-background variant */}
      {variant === "image-background" && showDecorations && (
        <div className="absolute inset-0 bg-linear-to-br from-black/30 to-black/50 z-0" />
      )}

      {/* Content */}
      {variant === "split-content" ? (
        <>
          <div className="z-10">{renderContent()}</div>
          <div className="z-10">{renderImagePlaceholder()}</div>
        </>
      ) : (
        <div className="z-10">{renderContent()}</div>
      )}

      {/* Decorative elements */}
      {showDecorations && variant !== "image-background" && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-linear-to-br from-purple-500 to-blue-500 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-linear-to-tr from-pink-500 to-orange-500 rounded-full blur-3xl" />
        </div>
      )}
    </section>
  );
}

export default HeroSection;
