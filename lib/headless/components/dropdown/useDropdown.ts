/**
 * useDropdown hook
 * Provides headless dropdown functionality for custom implementations
 */

import { useState, useCallback, useRef } from "react";
import { useClickOutside, useKeyboardNavigation, useId } from "../../core/hooks";

export interface UseDropdownOptions {
  /**
   * Whether the dropdown is initially open
   */
  defaultOpen?: boolean;
  /**
   * Controlled open state
   */
  open?: boolean;
  /**
   * Called when open state changes
   */
  onOpenChange?: (open: boolean) => void;
  /**
   * Called when an item is selected
   */
  onSelect?: (value: any) => void;
}

export interface UseDropdownReturn {
  /**
   * Whether the dropdown is currently open
   */
  isOpen: boolean;
  /**
   * Opens the dropdown
   */
  open: () => void;
  /**
   * Closes the dropdown
   */
  close: () => void;
  /**
   * Toggles the dropdown open/closed
   */
  toggle: () => void;
  /**
   * Props to spread on the trigger button
   */
  getButtonProps: () => {
    id: string;
    "aria-haspopup": true;
    "aria-expanded": boolean;
    "aria-controls": string;
    onClick: () => void;
    onKeyDown: (event: React.KeyboardEvent) => void;
  };
  /**
   * Props to spread on the items container
   */
  getMenuProps: () => {
    id: string;
    role: "menu";
    "aria-labelledby": string;
    tabIndex: number;
  };
  /**
   * Get props for an individual item
   */
  getItemProps: (options?: { value?: any; disabled?: boolean }) => {
    role: "menuitem";
    tabIndex: number;
    onClick: () => void;
    "aria-disabled"?: boolean;
  };
  /**
   * Ref for click outside detection
   */
  containerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Hook for building custom dropdown components
 * Handles state, keyboard navigation, and accessibility
 *
 * @example
 * ```tsx
 * function CustomDropdown() {
 *   const { isOpen, getButtonProps, getMenuProps, getItemProps, containerRef } = useDropdown();
 *
 *   return (
 *     <div ref={containerRef}>
 *       <button {...getButtonProps()}>Menu</button>
 *       {isOpen && (
 *         <ul {...getMenuProps()}>
 *           <li {...getItemProps({ value: '1' })}>Item 1</li>
 *           <li {...getItemProps({ value: '2' })}>Item 2</li>
 *         </ul>
 *       )}
 *     </div>
 *   );
 * }
 * ```
 */
export function useDropdown(options: UseDropdownOptions = {}): UseDropdownReturn {
  const {
    defaultOpen = false,
    open: controlledOpen,
    onOpenChange,
    onSelect,
  } = options;

  // State management
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  // IDs for accessibility
  const buttonId = useId("dropdown-button");
  const menuId = useId("dropdown-menu");

  // Callbacks
  const open = useCallback(() => {
    const newState = true;
    if (!isControlled) {
      setUncontrolledOpen(newState);
    }
    onOpenChange?.(newState);
  }, [isControlled, onOpenChange]);

  const close = useCallback(() => {
    const newState = false;
    if (!isControlled) {
      setUncontrolledOpen(newState);
    }
    onOpenChange?.(newState);
  }, [isControlled, onOpenChange]);

  const toggle = useCallback(() => {
    if (isOpen) {
      close();
    } else {
      open();
    }
  }, [isOpen, open, close]);

  // Click outside to close
  const containerRef = useClickOutside<HTMLDivElement>(() => {
    if (isOpen) {
      close();
    }
  });

  // Keyboard navigation
  const keyboardHandlers = useKeyboardNavigation({
    onEscape: close,
    onEnter: toggle,
    enabled: true,
  });

  // Prop getters
  const getButtonProps = useCallback(() => {
    return {
      id: buttonId,
      "aria-haspopup": true as const,
      "aria-expanded": isOpen,
      "aria-controls": menuId,
      onClick: toggle,
      onKeyDown: keyboardHandlers.onKeyDown,
    };
  }, [buttonId, isOpen, menuId, toggle, keyboardHandlers]);

  const getMenuProps = useCallback(() => {
    return {
      id: menuId,
      role: "menu" as const,
      "aria-labelledby": buttonId,
      tabIndex: -1,
    };
  }, [menuId, buttonId]);

  const getItemProps = useCallback(
    (itemOptions?: { value?: any; disabled?: boolean }) => {
      const { value, disabled = false } = itemOptions || {};

      return {
        role: "menuitem" as const,
        tabIndex: disabled ? -1 : 0,
        onClick: () => {
          if (!disabled) {
            onSelect?.(value);
            close();
          }
        },
        ...(disabled && { "aria-disabled": true as const }),
      };
    },
    [onSelect, close]
  );

  return {
    isOpen,
    open,
    close,
    toggle,
    getButtonProps,
    getMenuProps,
    getItemProps,
    containerRef,
  };
}
