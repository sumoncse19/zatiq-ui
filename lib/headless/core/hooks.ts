/**
 * Shared hooks for headless components
 * Provides reusable functionality across the library
 */

import { useEffect, useRef, useState, useCallback, RefObject } from "react";

/**
 * Hook to detect clicks outside of a ref element
 * Useful for closing dropdowns, modals, etc.
 *
 * @param handler - Function to call when click outside is detected
 * @returns ref to attach to the element
 */
export function useClickOutside<T extends HTMLElement = HTMLElement>(
  handler: () => void
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        handler();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handler]);

  return ref;
}

/**
 * Hook for managing keyboard navigation
 * Handles arrow keys, Enter, Escape, etc.
 *
 * @param options - Configuration for keyboard handling
 */
export function useKeyboardNavigation({
  onEscape,
  onEnter,
  onArrowDown,
  onArrowUp,
  enabled = true,
}: {
  onEscape?: () => void;
  onEnter?: () => void;
  onArrowDown?: () => void;
  onArrowUp?: () => void;
  enabled?: boolean;
}) {
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (!enabled) return;

      switch (event.key) {
        case "Escape":
          event.preventDefault();
          onEscape?.();
          break;
        case "Enter":
          event.preventDefault();
          onEnter?.();
          break;
        case "ArrowDown":
          event.preventDefault();
          onArrowDown?.();
          break;
        case "ArrowUp":
          event.preventDefault();
          onArrowUp?.();
          break;
      }
    },
    [enabled, onEscape, onEnter, onArrowDown, onArrowUp]
  );

  return { onKeyDown: handleKeyDown };
}

/**
 * Hook for managing focus trap within a container
 * Keeps focus within the element (useful for modals)
 *
 * @param enabled - Whether the focus trap is active
 * @returns ref to attach to the container
 */
export function useFocusTrap<T extends HTMLElement = HTMLElement>(
  enabled: boolean = true
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (!enabled || !ref.current) return;

    const element = ref.current;
    const focusableElements = element.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    // Focus first element on mount
    firstElement.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;

      if (event.shiftKey) {
        // Shift + Tab: Focus last element if on first
        if (document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        }
      } else {
        // Tab: Focus first element if on last
        if (document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    element.addEventListener("keydown", handleKeyDown);
    return () => {
      element.removeEventListener("keydown", handleKeyDown);
    };
  }, [enabled]);

  return ref;
}

/**
 * Hook for managing controlled/uncontrolled state
 * Allows components to work in both modes
 *
 * @param value - Controlled value
 * @param defaultValue - Default uncontrolled value
 * @param onChange - Change handler
 * @returns [current value, setter function]
 */
export function useControlledState<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (value: T) => void
): [T, (value: T) => void] {
  const [uncontrolledState, setUncontrolledState] = useState<T>(defaultValue);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : uncontrolledState;

  const setValue = useCallback(
    (newValue: T) => {
      if (!isControlled) {
        setUncontrolledState(newValue);
      }
      onChange?.(newValue);
    },
    [isControlled, onChange]
  );

  return [currentValue, setValue];
}

/**
 * Hook to generate unique IDs for accessibility
 * Ensures consistent IDs across renders
 *
 * @param prefix - Optional prefix for the ID
 * @returns unique ID string
 */
let id = 0;
const genId = () => ++id;

export function useId(prefix: string = "headless-ui"): string {
  const [id] = useState(() => `${prefix}-${genId()}`);
  return id;
}

/**
 * Hook for portal management (rendering outside DOM hierarchy)
 * Useful for modals, tooltips, etc.
 *
 * @param enabled - Whether portal is enabled
 * @returns portal element ref
 */
export function usePortal(enabled: boolean = true): HTMLElement | null {
  const [portalElement, setPortalElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!enabled) {
      setPortalElement(null);
      return;
    }

    const element = document.createElement("div");
    element.setAttribute("data-headless-portal", "");
    document.body.appendChild(element);
    setPortalElement(element);

    return () => {
      document.body.removeChild(element);
    };
  }, [enabled]);

  return portalElement;
}

/**
 * Hook for managing body scroll lock
 * Prevents scrolling when modals are open
 *
 * @param locked - Whether scroll should be locked
 */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    // Check if scrollbar is present
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [locked]);
}
