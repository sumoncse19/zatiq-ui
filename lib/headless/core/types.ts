/**
 * Core type definitions for the headless UI library
 * Provides polymorphic component types and utility types
 */

import React from "react";

/**
 * Utility type to extract props from a component or element
 */
export type PropsOf<
  T extends keyof React.JSX.IntrinsicElements | React.JSXElementConstructor<any>
> = T extends React.JSXElementConstructor<infer P>
  ? P
  : T extends keyof React.JSX.IntrinsicElements
  ? React.JSX.IntrinsicElements[T]
  : never;

/**
 * Props for polymorphic components with 'as' prop
 * Allows components to be rendered as any element while maintaining type safety
 */
export type PolymorphicComponentProps<
  E extends React.ElementType,
  P = {}
> = P &
  Omit<PropsOf<E>, keyof P | "as"> & {
    as?: E;
  };

/**
 * Default element type for polymorphic components
 */
export type PolymorphicRef<E extends React.ElementType> =
  React.ComponentPropsWithRef<E>["ref"];

/**
 * Polymorphic component with forwardRef support
 */
export type PolymorphicComponent<
  DefaultElement extends React.ElementType,
  Props = {}
> = <E extends React.ElementType = DefaultElement>(
  props: PolymorphicComponentProps<E, Props & { ref?: PolymorphicRef<E> }>
) => React.ReactElement | null;

/**
 * Render prop function type
 */
export type RenderProp<T> = (props: T) => React.ReactNode;

/**
 * Common component state types
 */
export interface ComponentState {
  open?: boolean;
  selected?: boolean;
  active?: boolean;
  disabled?: boolean;
  focused?: boolean;
}

/**
 * Keyboard event handlers
 */
export interface KeyboardHandlers {
  onKeyDown?: (event: React.KeyboardEvent) => void;
  onKeyUp?: (event: React.KeyboardEvent) => void;
}

/**
 * Focus management handlers
 */
export interface FocusHandlers {
  onFocus?: (event: React.FocusEvent) => void;
  onBlur?: (event: React.FocusEvent) => void;
}

/**
 * Mouse event handlers
 */
export interface MouseHandlers {
  onClick?: (event: React.MouseEvent) => void;
  onMouseEnter?: (event: React.MouseEvent) => void;
  onMouseLeave?: (event: React.MouseEvent) => void;
}
