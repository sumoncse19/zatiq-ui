/**
 * Toggle Component
 * Headless toggle/switch component following the same pattern as other headless components
 */

import React from "react";
import {
  PolymorphicComponentProps,
  RenderProp,
} from "../../core/types";
import { useControlledState } from "../../core/hooks";

// ============================================================================
// Types
// ============================================================================

export interface ToggleState {
  checked: boolean;
  toggle: () => void;
  setChecked: (checked: boolean) => void;
}

export interface ToggleProps {
  /**
   * Whether the toggle is checked (controlled)
   */
  checked?: boolean;
  /**
   * Default checked state (uncontrolled)
   */
  defaultChecked?: boolean;
  /**
   * Called when toggle state changes
   */
  onChange?: (checked: boolean) => void;
  /**
   * Whether the toggle is disabled
   */
  disabled?: boolean;
  /**
   * Toggle content (render prop or JSX)
   */
  children:
    | React.ReactNode
    | RenderProp<{ checked: boolean; toggle: () => void }>;
}

// ============================================================================
// Hook
// ============================================================================

/**
 * Hook for managing toggle state
 * Can be used to build custom toggle implementations
 *
 * @example
 * ```tsx
 * const { checked, toggle, getToggleProps } = useToggle({
 *   defaultChecked: false,
 *   onChange: (checked) => console.log(checked)
 * });
 * ```
 */
export function useToggle({
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  disabled = false,
}: {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}) {
  const [checked, setChecked] = useControlledState(
    controlledChecked,
    defaultChecked,
    onChange
  );

  const toggle = () => {
    if (disabled) return;
    setChecked(!checked);
  };

  const getToggleProps = () => ({
    role: "switch",
    "aria-checked": checked,
    disabled,
    onClick: toggle,
    "data-headless-toggle": "",
    "data-state": checked ? "checked" : "unchecked",
    "data-disabled": disabled,
  });

  return {
    checked,
    toggle,
    setChecked,
    getToggleProps,
  };
}

// ============================================================================
// Root Component
// ============================================================================

type ToggleRootProps<E extends React.ElementType = "button"> =
  PolymorphicComponentProps<
    E,
    {
      /**
       * Whether the toggle is checked (controlled)
       */
      checked?: boolean;
      /**
       * Default checked state (uncontrolled)
       */
      defaultChecked?: boolean;
      /**
       * Called when toggle state changes
       */
      onChange?: (checked: boolean) => void;
      /**
       * Whether the toggle is disabled
       */
      disabled?: boolean;
      /**
       * Toggle content (render prop or JSX)
       */
      children:
        | React.ReactNode
        | RenderProp<{ checked: boolean; toggle: () => void }>;
    }
  >;

/**
 * Toggle root component
 * Headless toggle that manages state and provides context
 *
 * @example
 * ```tsx
 * // Basic usage
 * <Toggle defaultChecked={true}>
 *   {({ checked }) => (
 *     <div>Toggle is {checked ? 'ON' : 'OFF'}</div>
 *   )}
 * </Toggle>
 *
 * // Custom element
 * <Toggle as="div" checked={isEnabled} onChange={setIsEnabled}>
 *   {({ checked, toggle }) => (
 *     <button onClick={toggle}>
 *       {checked ? 'Enabled' : 'Disabled'}
 *     </button>
 *   )}
 * </Toggle>
 * ```
 */
export function Toggle<E extends React.ElementType = "button">(
  props: ToggleRootProps<E>
) {
  const {
    as,
    checked: controlledChecked,
    defaultChecked = false,
    onChange,
    disabled = false,
    children,
    onClick,
    ...rest
  } = props;

  const Component = (as || "button") as React.ElementType;

  const { checked, toggle, getToggleProps } = useToggle({
    checked: controlledChecked,
    defaultChecked,
    onChange,
    disabled,
  });

  const handleClick = (event: React.MouseEvent) => {
    toggle();
    onClick?.(event);
  };

  return (
    <Component
      type={Component === "button" ? "button" : undefined}
      {...getToggleProps()}
      onClick={handleClick}
      {...rest}
    >
      {typeof children === "function"
        ? children({ checked, toggle })
        : children}
    </Component>
  );
}

Toggle.displayName = "Toggle";

export default Toggle;
