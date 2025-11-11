/**
 * Modal Component
 * Headless modal/dialog component with accessibility and portal support
 */

import React, { forwardRef, createContext, useContext, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  PolymorphicComponentProps,
  PolymorphicRef,
  RenderProp,
} from "../../core/types";
import {
  useControlledState,
  useFocusTrap,
  useBodyScrollLock,
  useId,
} from "../../core/hooks";

// ============================================================================
// Context
// ============================================================================

interface ModalContextValue {
  isOpen: boolean;
  close: () => void;
  titleId: string;
  descriptionId: string;
}

const ModalContext = createContext<ModalContextValue | undefined>(undefined);

function useModalContext() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("Modal compound components must be used within <Modal />");
  }
  return context;
}

// ============================================================================
// Root Component
// ============================================================================

export interface ModalProps {
  /**
   * Whether the modal is open (controlled)
   */
  open?: boolean;
  /**
   * Default open state (uncontrolled)
   */
  defaultOpen?: boolean;
  /**
   * Called when modal open state changes
   */
  onOpenChange?: (open: boolean) => void;
  /**
   * Modal content
   */
  children: React.ReactNode | RenderProp<{ isOpen: boolean; close: () => void }>;
}

/**
 * Modal root component
 * Handles portal rendering, focus trap, and body scroll lock
 *
 * @example
 * ```tsx
 * <Modal open={isOpen} onOpenChange={setIsOpen}>
 *   <Modal.Overlay />
 *   <Modal.Panel>
 *     <Modal.Title>Title</Modal.Title>
 *     <Modal.Description>Description</Modal.Description>
 *     <button onClick={() => close()}>Close</button>
 *   </Modal.Panel>
 * </Modal>
 * ```
 */
export const Modal = forwardRef<HTMLDivElement, ModalProps>((props, ref) => {
  const { open, defaultOpen = false, onOpenChange, children } = props;

  const [isOpen, setIsOpen] = useControlledState(
    open,
    defaultOpen,
    onOpenChange
  );

  const titleId = useId("modal-title");
  const descriptionId = useId("modal-description");

  const close = () => setIsOpen(false);

  // Body scroll lock when modal is open
  useBodyScrollLock(isOpen);

  // ESC key to close
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  if (!isOpen) return null;

  const contextValue: ModalContextValue = {
    isOpen,
    close,
    titleId,
    descriptionId,
  };

  const content = (
    <ModalContext.Provider value={contextValue}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        data-headless-modal=""
        data-state="open"
      >
        {typeof children === "function" ? children({ isOpen, close }) : children}
      </div>
    </ModalContext.Provider>
  );

  // Render in portal
  return typeof document !== "undefined"
    ? createPortal(content, document.body)
    : null;
});

Modal.displayName = "Modal";

// ============================================================================
// Overlay Component
// ============================================================================

type ModalOverlayProps<E extends React.ElementType = "div"> =
  PolymorphicComponentProps<
    E,
    {
      /**
       * Whether clicking overlay closes modal
       */
      dismissable?: boolean;
    }
  >;

/**
 * Modal backdrop overlay
 *
 * @example
 * ```tsx
 * <Modal.Overlay className="bg-black/50" />
 * <Modal.Overlay dismissable={false} />
 * ```
 */
const ModalOverlay = <E extends React.ElementType = "div">(
  props: ModalOverlayProps<E>
) => {
  const { as: Component = "div", dismissable = true, onClick, className, ...rest } = props;
  const { close } = useModalContext();

  const handleClick = (event: React.MouseEvent) => {
    if (dismissable) {
      close();
    }
    onClick?.(event);
  };

  return (
    <Component
      data-headless-modal-overlay=""
      aria-hidden="true"
      onClick={handleClick}
      className={`animate-fadeIn ${className || ''}`}
      {...rest}
    />
  );
};

ModalOverlay.displayName = "Modal.Overlay";

// ============================================================================
// Panel Component
// ============================================================================

type ModalPanelProps<E extends React.ElementType = "div"> =
  PolymorphicComponentProps<
    E,
    {
      children: React.ReactNode;
    }
  >;

/**
 * Modal content panel
 * Includes focus trap
 *
 * @example
 * ```tsx
 * <Modal.Panel className="bg-white rounded-lg p-6">
 *   Modal content here
 * </Modal.Panel>
 * ```
 */
const ModalPanel = <E extends React.ElementType = "div">(
  props: ModalPanelProps<E>
) => {
  const { as: Component = "div", children, className, ...rest } = props;
  const focusTrapRef = useFocusTrap<HTMLDivElement>();

  return (
    <Component
      ref={focusTrapRef}
      data-headless-modal-panel=""
      className={`animate-scale-up ${className || ''}`}
      style={{
        animation: 'scaleUp 0.3s ease-out forwards'
      }}
      {...rest}
    >
      {children}
    </Component>
  );
};

ModalPanel.displayName = "Modal.Panel";

// ============================================================================
// Title Component
// ============================================================================

type ModalTitleProps<E extends React.ElementType = "h2"> =
  PolymorphicComponentProps<E, { children: React.ReactNode }>;

const ModalTitle = <E extends React.ElementType = "h2">(
  props: ModalTitleProps<E>
) => {
  const { as: Component = "h2", children, ...rest } = props;
  const { titleId } = useModalContext();

  return (
    <Component
      id={titleId}
      data-headless-modal-title=""
      {...rest}
    >
      {children}
    </Component>
  );
};

ModalTitle.displayName = "Modal.Title";

// ============================================================================
// Description Component
// ============================================================================

type ModalDescriptionProps<E extends React.ElementType = "p"> =
  PolymorphicComponentProps<E, { children: React.ReactNode }>;

const ModalDescription = <E extends React.ElementType = "p">(
  props: ModalDescriptionProps<E>
) => {
  const { as: Component = "p", children, ...rest } = props;
  const { descriptionId } = useModalContext();

  return (
    <Component
      id={descriptionId}
      data-headless-modal-description=""
      {...rest}
    >
      {children}
    </Component>
  );
};

ModalDescription.displayName = "Modal.Description";

// ============================================================================
// Compound exports
// ============================================================================

export default Object.assign(Modal, {
  Overlay: ModalOverlay,
  Panel: ModalPanel,
  Title: ModalTitle,
  Description: ModalDescription,
});
