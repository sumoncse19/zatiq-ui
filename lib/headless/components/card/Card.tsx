/**
 * Card Component
 * Headless card component with multiple variants
 */

import React, { forwardRef } from "react";
import { PolymorphicComponentProps, RenderProp } from "../../core/types";

// ============================================================================
// Root Component
// ============================================================================

export interface CardProps {
  /**
   * Card content
   */
  children: React.ReactNode | RenderProp<{ variant?: string }>;
  /**
   * Card variant style
   */
  variant?: "default" | "elevated" | "outlined";
  /**
   * Additional CSS class names
   */
  className?: string;
}

/**
 * Card root component
 * Provides a flexible container for content
 *
 * @example
 * ```tsx
 * <Card variant="elevated">
 *   <Card.Header>
 *     <Card.Title>Card Title</Card.Title>
 *     <Card.Description>Card description</Card.Description>
 *   </Card.Header>
 *   <Card.Content>
 *     Card content here
 *   </Card.Content>
 *   <Card.Footer>
 *     <button>Action</button>
 *   </Card.Footer>
 * </Card>
 * ```
 */
export const Card = forwardRef<HTMLDivElement, CardProps>((props, ref) => {
  const { children, variant = "default", className, ...rest } = props;

  return (
    <div
      ref={ref}
      data-headless-card=""
      data-variant={variant}
      className={className}
      {...rest}
    >
      {typeof children === "function" ? children({ variant }) : children}
    </div>
  );
});

Card.displayName = "Card";

// ============================================================================
// Header Component
// ============================================================================

type CardHeaderProps<E extends React.ElementType = "div"> =
  PolymorphicComponentProps<
    E,
    {
      children: React.ReactNode;
    }
  >;

/**
 * Card header section
 *
 * @example
 * ```tsx
 * <Card.Header>
 *   <Card.Title>Title</Card.Title>
 * </Card.Header>
 * ```
 */
const CardHeader = <E extends React.ElementType = "div">(
  props: CardHeaderProps<E>
) => {
  const { as: Component = "div", children, ...rest } = props;

  return (
    <Component data-headless-card-header="" {...rest}>
      {children}
    </Component>
  );
};

CardHeader.displayName = "Card.Header";

// ============================================================================
// Title Component
// ============================================================================

type CardTitleProps<E extends React.ElementType = "h3"> =
  PolymorphicComponentProps<E, { children: React.ReactNode }>;

const CardTitle = <E extends React.ElementType = "h3">(
  props: CardTitleProps<E>
) => {
  const { as: Component = "h3", children, ...rest } = props;

  return (
    <Component data-headless-card-title="" {...rest}>
      {children}
    </Component>
  );
};

CardTitle.displayName = "Card.Title";

// ============================================================================
// Description Component
// ============================================================================

type CardDescriptionProps<E extends React.ElementType = "p"> =
  PolymorphicComponentProps<E, { children: React.ReactNode }>;

const CardDescription = <E extends React.ElementType = "p">(
  props: CardDescriptionProps<E>
) => {
  const { as: Component = "p", children, ...rest } = props;

  return (
    <Component data-headless-card-description="" {...rest}>
      {children}
    </Component>
  );
};

CardDescription.displayName = "Card.Description";

// ============================================================================
// Content Component
// ============================================================================

type CardContentProps<E extends React.ElementType = "div"> =
  PolymorphicComponentProps<
    E,
    {
      children: React.ReactNode;
    }
  >;

/**
 * Card main content area
 *
 * @example
 * ```tsx
 * <Card.Content>
 *   Your content here
 * </Card.Content>
 * ```
 */
const CardContent = <E extends React.ElementType = "div">(
  props: CardContentProps<E>
) => {
  const { as: Component = "div", children, ...rest } = props;

  return (
    <Component data-headless-card-content="" {...rest}>
      {children}
    </Component>
  );
};

CardContent.displayName = "Card.Content";

// ============================================================================
// Footer Component
// ============================================================================

type CardFooterProps<E extends React.ElementType = "div"> =
  PolymorphicComponentProps<
    E,
    {
      children: React.ReactNode;
    }
  >;

/**
 * Card footer section
 *
 * @example
 * ```tsx
 * <Card.Footer>
 *   <button>Action</button>
 * </Card.Footer>
 * ```
 */
const CardFooter = <E extends React.ElementType = "div">(
  props: CardFooterProps<E>
) => {
  const { as: Component = "div", children, ...rest } = props;

  return (
    <Component data-headless-card-footer="" {...rest}>
      {children}
    </Component>
  );
};

CardFooter.displayName = "Card.Footer";

// ============================================================================
// Image Component
// ============================================================================

type CardImageProps<E extends React.ElementType = "img"> =
  PolymorphicComponentProps<
    E,
    {
      src: string;
      alt: string;
    }
  >;

/**
 * Card image component
 *
 * @example
 * ```tsx
 * <Card.Image src="/image.jpg" alt="Description" />
 * ```
 */
const CardImage = <E extends React.ElementType = "img">(
  props: CardImageProps<E>
) => {
  const { as: Component = "img", src, alt, ...rest } = props;

  return (
    <Component data-headless-card-image="" src={src} alt={alt} {...rest} />
  );
};

CardImage.displayName = "Card.Image";

// ============================================================================
// Compound exports
// ============================================================================

export default Object.assign(Card, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
  Image: CardImage,
});
