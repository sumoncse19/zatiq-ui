import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ShoppingCart, Heart, Star } from "lucide-react";

/**
 * Product Card component variants using CVA
 * Provides flexible layout and styling options for product displays
 */
const productCardVariants = cva(
  // Base styles applied to all variants
  "group relative overflow-hidden transition-all duration-300 ease-in-out cursor-pointer animate-fadeInUp",
  {
    variants: {
      // Layout variants - how the product card content is arranged
      variant: {
        default: "flex flex-col rounded-lg bg-white",
        horizontal: "flex flex-row gap-4 rounded-lg bg-white",
        compact: "flex flex-col rounded-lg bg-white",
        "overlay-content":
          "flex flex-col rounded-lg bg-white relative overflow-hidden",
      },
      // Visual style variants
      style: {
        "shadow-md":
          "shadow-md hover:shadow-xl border border-gray-100 hover:border-gray-200",
        "shadow-lg":
          "shadow-lg hover:shadow-2xl border border-gray-200 hover:border-gray-300",
        minimal: "border border-gray-200 hover:border-gray-400",
        elevated: "shadow-xl hover:shadow-2xl hover:-translate-y-2 border-none animate-bounce-in",
      },
    },
    defaultVariants: {
      variant: "default",
      style: "shadow-md",
    },
  }
);

const imageContainerVariants = cva(
  "relative overflow-hidden bg-gray-100 transition-transform duration-300",
  {
    variants: {
      variant: {
        default: "aspect-square w-full group-hover:scale-105",
        horizontal: "aspect-square w-32 h-32 flex-shrink-0 rounded-md",
        compact: "aspect-video w-full group-hover:scale-105",
        "overlay-content": "aspect-square w-full group-hover:scale-110",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const contentVariants = cva("transition-all duration-300", {
  variants: {
    variant: {
      default: "p-4 flex flex-col gap-2",
      horizontal: "flex-1 flex flex-col justify-between py-2",
      compact: "p-3 flex flex-col gap-1",
      "overlay-content":
        "absolute inset-0 p-4 flex flex-col justify-end bg-linear-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface ProductCardProps
  extends VariantProps<typeof productCardVariants> {
  /** Product name */
  productName?: string;
  /** Product price */
  productPrice?: string;
  /** Product description (optional) */
  productDescription?: string;
  /** Product rating (0-5) */
  rating?: number;
  /** Show add to cart button */
  showCart?: boolean;
  /** Show wishlist button */
  showWishlist?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * ProductCard Component
 *
 * A highly customizable product card component for e-commerce applications.
 * Supports multiple layout variants and visual styles.
 *
 * @example
 * ```tsx
 * <ProductCard
 *   productName="Premium T-Shirt"
 *   productPrice="$29.99"
 *   variant="default"
 *   style="shadow-md"
 *   rating={4.5}
 *   showCart={true}
 *   showWishlist={true}
 * />
 * ```
 */
export function ProductCard({
  productName = "Product Name",
  productPrice = "$0.00",
  productDescription,
  variant,
  style,
  rating = 4.5,
  showCart = true,
  showWishlist = true,
  className,
}: ProductCardProps) {
  const renderRating = () => {
    if (!rating) return null;

    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "w-4 h-4",
              i < Math.floor(rating)
                ? "fill-yellow-400 text-yellow-400"
                : "fill-gray-200 text-gray-200"
            )}
          />
        ))}
        <span
          className={cn(
            "text-sm ml-1",
            variant === "overlay-content" ? "text-white" : "text-gray-600"
          )}
        >
          ({rating.toFixed(1)})
        </span>
      </div>
    );
  };

  const renderActions = () => {
    if (!showCart && !showWishlist) return null;

    return (
      <div className="flex gap-2 mt-2">
        {showCart && (
          <button
            className={cn(
              "flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md font-medium transition-all duration-300 hover:scale-110 active:scale-95 hover:shadow-lg animate-fadeIn",
              variant === "overlay-content"
                ? "bg-white text-gray-900 hover:bg-gray-100"
                : "bg-gray-900 text-white hover:bg-gray-800"
            )}
          >
            <ShoppingCart className="w-4 h-4 transition-transform hover:rotate-12" />
            <span className="hidden sm:inline">Add to Cart</span>
          </button>
        )}
        {showWishlist && (
          <button
            className={cn(
              "p-2 rounded-md transition-all duration-300 hover:scale-110 active:scale-95 animate-fadeIn animate-delay-200",
              variant === "overlay-content"
                ? "bg-white/20 text-white hover:bg-white/30"
                : "bg-gray-100 text-gray-900 hover:bg-gray-200"
            )}
            aria-label="Add to wishlist"
          >
            <Heart className="w-5 h-5 transition-all hover:fill-red-500 hover:text-red-500" />
          </button>
        )}
      </div>
    );
  };

  const renderProductInfo = () => (
    <>
      <div className="flex items-start justify-between gap-2">
        <h3
          className={cn(
            "font-semibold line-clamp-2",
            variant === "overlay-content"
              ? "text-white text-lg"
              : "text-gray-900",
            variant === "compact" ? "text-sm" : "text-base"
          )}
        >
          {productName}
        </h3>
      </div>

      {productDescription &&
        variant !== "compact" &&
        variant !== "horizontal" && (
          <p
            className={cn(
              "text-sm line-clamp-2",
              variant === "overlay-content" ? "text-white/90" : "text-gray-600"
            )}
          >
            {productDescription}
          </p>
        )}

      {renderRating()}

      <div className="flex items-baseline gap-2 mt-auto">
        <span
          className={cn(
            "font-bold",
            variant === "overlay-content"
              ? "text-white text-2xl"
              : "text-gray-900 text-xl",
            variant === "compact" && "text-lg"
          )}
        >
          {productPrice}
        </span>
        {variant !== "compact" && variant !== "overlay-content" && (
          <span className="text-sm text-gray-500 line-through">
            ${(parseFloat(productPrice.replace("$", "")) * 1.5).toFixed(2)}
          </span>
        )}
      </div>
    </>
  );

  const renderImagePlaceholder = () => (
    <div className={cn(imageContainerVariants({ variant }))}>
      <div className="absolute inset-0 bg-linear-to-br from-blue-400 to-purple-400 flex items-center justify-center">
        <div className="text-white/40 text-4xl font-bold">IMG</div>
      </div>
      {/* Quick actions overlay */}
      {variant !== "overlay-content" && (
        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {showWishlist && (
            <button
              className="bg-white/90 p-2 rounded-full hover:bg-white transition-all shadow-md"
              aria-label="Add to wishlist"
            >
              <Heart className="w-4 h-4 text-gray-900" />
            </button>
          )}
        </div>
      )}
    </div>
  );

  return (
    <article className={cn(productCardVariants({ variant, style }), className)}>
      {renderImagePlaceholder()}

      <div className={cn(contentVariants({ variant }))}>
        {renderProductInfo()}
        {variant !== "overlay-content" && renderActions()}
      </div>

      {/* Badge for sale/new items */}
      {variant !== "overlay-content" && (
        <div className="absolute top-3 left-3 animate-bounceIn animate-delay-300">
          <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md animate-pulse">
            SALE
          </span>
        </div>
      )}
    </article>
  );
}

export default ProductCard;
