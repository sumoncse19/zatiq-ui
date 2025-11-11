/**
 * Dropdown Component
 * Headless dropdown/select component with compound components pattern
 */

import React, { forwardRef, createContext, useContext } from "react";
import {
  PolymorphicComponentProps,
  PolymorphicRef,
  RenderProp,
} from "../../core/types";
import { useDropdown, UseDropdownOptions } from "./useDropdown";

// ============================================================================
// Context
// ============================================================================

interface DropdownContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  onSelect?: (value: any) => void;
}

const DropdownContext = createContext<DropdownContextValue | undefined>(
  undefined
);

function useDropdownContext() {
  const context = useContext(DropdownContext);
  if (!context) {
    throw new Error(
      "Dropdown compound components must be used within <Dropdown />"
    );
  }
  return context;
}

// ============================================================================
// Root Component
// ============================================================================

export interface DropdownProps extends UseDropdownOptions {
  /**
   * Dropdown content (compound components or render prop)
   */
  children: React.ReactNode | RenderProp<{ isOpen: boolean }>;
  /**
   * Additional CSS class names
   */
  className?: string;
}

/**
 * Dropdown root component
 * Provides context for all child components
 *
 * @example
 * ```tsx
 * <Dropdown>
 *   <Dropdown.Button>Menu</Dropdown.Button>
 *   <Dropdown.Items>
 *     <Dropdown.Item>Item 1</Dropdown.Item>
 *     <Dropdown.Item>Item 2</Dropdown.Item>
 *   </Dropdown.Items>
 * </Dropdown>
 * ```
 */
export const Dropdown = forwardRef<HTMLDivElement, DropdownProps>(
  (props, ref) => {
    const { children, className, ...dropdownOptions } = props;
    const { isOpen, open, close, toggle, containerRef, getButtonProps, getMenuProps } =
      useDropdown(dropdownOptions);

    const contextValue: DropdownContextValue = {
      isOpen,
      open,
      close,
      toggle,
      onSelect: dropdownOptions.onSelect,
    };

    return (
      <DropdownContext.Provider value={contextValue}>
        <div ref={ref || containerRef} className={className} data-headless-dropdown="">
          {typeof children === "function"
            ? children({ isOpen })
            : children}
        </div>
      </DropdownContext.Provider>
    );
  }
);

Dropdown.displayName = "Dropdown";

// ============================================================================
// Button Component
// ============================================================================

type DropdownButtonProps<E extends React.ElementType = "button"> =
  PolymorphicComponentProps<
    E,
    {
      /**
       * Button content (text, JSX, or render prop)
       */
      children: React.ReactNode | RenderProp<{ isOpen: boolean }>;
    }
  >;

/**
 * Dropdown trigger button
 * Can be rendered as any element using the 'as' prop
 *
 * @example
 * ```tsx
 * <Dropdown.Button>Click me</Dropdown.Button>
 * <Dropdown.Button as="div">Custom element</Dropdown.Button>
 * <Dropdown.Button>{({ isOpen }) => isOpen ? 'Close' : 'Open'}</Dropdown.Button>
 * ```
 */
const DropdownButton = <E extends React.ElementType = "button">(
  props: DropdownButtonProps<E>
) => {
  const { as: Component = "button", children, ...rest } = props;
  const { isOpen, toggle } = useDropdownContext();

  return (
    <Component
      type={Component === "button" ? "button" : undefined}
      aria-haspopup="true"
      aria-expanded={isOpen}
      onClick={toggle}
      data-headless-dropdown-button=""
      data-state={isOpen ? "open" : "closed"}
      {...rest}
    >
      {typeof children === "function" ? children({ isOpen }) : children}
    </Component>
  );
};

DropdownButton.displayName = "Dropdown.Button";

// ============================================================================
// Items Component
// ============================================================================

type DropdownItemsProps<E extends React.ElementType = "div"> =
  PolymorphicComponentProps<
    E,
    {
      /**
       * Menu items
       */
      children: React.ReactNode;
    }
  >;

/**
 * Dropdown items container
 * Only renders when dropdown is open
 *
 * @example
 * ```tsx
 * <Dropdown.Items>
 *   <Dropdown.Item>Option 1</Dropdown.Item>
 *   <Dropdown.Item>Option 2</Dropdown.Item>
 * </Dropdown.Items>
 * ```
 */
const DropdownItems = <E extends React.ElementType = "div">(
  props: DropdownItemsProps<E>
) => {
  const { as: Component = "div", children, className, ...rest } = props;
  const { isOpen } = useDropdownContext();

  if (!isOpen) return null;

  return (
    <Component
      role="menu"
      data-headless-dropdown-items=""
      data-state="open"
      className={`animate-fadeInDown animate-faster ${className || ''}`}
      {...rest}
    >
      {children}
    </Component>
  );
};

DropdownItems.displayName = "Dropdown.Items";

// ============================================================================
// Item Component
// ============================================================================

type DropdownItemProps<E extends React.ElementType = "button"> =
  PolymorphicComponentProps<
    E,
    {
      /**
       * Item content (text, JSX, or render prop)
       */
      children:
        | React.ReactNode
        | RenderProp<{ active: boolean; disabled: boolean }>;
      /**
       * Value to pass to onSelect
       */
      value?: any;
      /**
       * Whether the item is disabled
       */
      disabled?: boolean;
      /**
       * Called when item is selected
       */
      onSelect?: () => void;
    }
  >;

/**
 * Dropdown menu item
 * Handles selection and closing the dropdown
 *
 * @example
 * ```tsx
 * <Dropdown.Item value="option1">Option 1</Dropdown.Item>
 * <Dropdown.Item disabled>Disabled</Dropdown.Item>
 * <Dropdown.Item onSelect={() => console.log('Selected')}>
 *   Custom action
 * </Dropdown.Item>
 * ```
 */
const DropdownItem = <E extends React.ElementType = "button">(
  props: DropdownItemProps<E>
) => {
  const {
    as: Component = "button",
    children,
    value,
    disabled = false,
    onSelect: onItemSelect,
    onClick,
    className,
    ...rest
  } = props;

  const { close, onSelect: onDropdownSelect } = useDropdownContext();
  const [active, setActive] = React.useState(false);

  const handleClick = (event: React.MouseEvent) => {
    if (disabled) {
      event.preventDefault();
      return;
    }

    onItemSelect?.();
    onDropdownSelect?.(value);
    close();
    onClick?.(event);
  };

  return (
    <Component
      type={Component === "button" ? "button" : undefined}
      role="menuitem"
      disabled={disabled}
      aria-disabled={disabled}
      data-headless-dropdown-item=""
      data-active={active}
      data-disabled={disabled}
      onClick={handleClick}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      className={`transition-all duration-200 ${className || ''}`}
      {...rest}
    >
      {typeof children === "function"
        ? children({ active, disabled })
        : children}
    </Component>
  );
};

DropdownItem.displayName = "Dropdown.Item";

// ============================================================================
// Compound exports
// ============================================================================

export default Object.assign(Dropdown, {
  Button: DropdownButton,
  Items: DropdownItems,
  Item: DropdownItem,
});
