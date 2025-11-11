/**
 * Context utilities for compound components
 * Provides type-safe context creation and consumption
 */

import React, { useContext } from "react";

/**
 * Creates a typed context with a custom hook for consumption
 * Throws an error if used outside of provider
 *
 * @param componentName - Name of the component for error messages
 * @returns [Provider, useContext hook]
 *
 * @example
 * const [DropdownProvider, useDropdownContext] = createContext<DropdownContext>("Dropdown");
 */
export function createContext<T>(componentName: string) {
  const Context = React.createContext<T | undefined>(undefined);

  function useComponentContext() {
    const context = useContext(Context);
    if (context === undefined) {
      throw new Error(
        `use${componentName}Context must be used within a ${componentName}Provider`
      );
    }
    return context;
  }

  return [Context.Provider, useComponentContext] as const;
}

/**
 * Creates a safe context that doesn't throw if used outside provider
 * Returns undefined instead
 *
 * @param componentName - Name of the component for debugging
 * @returns [Provider, useContext hook]
 */
export function createSafeContext<T>(componentName: string) {
  const Context = React.createContext<T | undefined>(undefined);

  function useComponentContext() {
    return useContext(Context);
  }

  return [Context.Provider, useComponentContext] as const;
}
