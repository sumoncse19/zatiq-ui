# Zatiq Headless UI Library

> Professional headless components for React, built with TypeScript following SOLID principles

A comprehensive headless component library inspired by Headless UI and Radix UI. Provides unstyled, accessible components with complete styling control, multiple API patterns, and enterprise-grade architecture.

## Features

- **Fully Headless**: Zero styling included - complete control over design
- **Multiple API Patterns**: Compound components, hooks, render props, and polymorphic 'as' prop
- **TypeScript First**: Full type safety with generics and IntelliSense
- **Accessibility Built-in**: ARIA attributes, keyboard navigation, focus management
- **SOLID Principles**: Clean, maintainable, extensible architecture
- **Production Ready**: Portal rendering, focus traps, body scroll locks
- **Framework Agnostic**: Works with any CSS solution (Tailwind, CSS-in-JS, etc.)

## Installation

```bash
pnpm install
```

## Quick Start

```tsx
import { Dropdown, Modal } from '@/lib/headless';

// Simple dropdown
<Dropdown>
  <Dropdown.Button>Menu</Dropdown.Button>
  <Dropdown.Items>
    <Dropdown.Item value="1">Option 1</Dropdown.Item>
    <Dropdown.Item value="2">Option 2</Dropdown.Item>
  </Dropdown.Items>
</Dropdown>

// Modal with portal rendering
<Modal open={isOpen} onOpenChange={setIsOpen}>
  <Modal.Overlay className="fixed inset-0 bg-black/50" />
  <div className="fixed inset-0 flex items-center justify-center">
    <Modal.Panel className="bg-white rounded-lg p-6">
      <Modal.Title>Title</Modal.Title>
      <Modal.Description>Description</Modal.Description>
      <button onClick={() => setIsOpen(false)}>Close</button>
    </Modal.Panel>
  </div>
</Modal>
```

## Components

### Dropdown

Fully accessible dropdown/select component with keyboard navigation.

**Compound Components API:**
```tsx
<Dropdown onSelect={(value) => console.log(value)}>
  <Dropdown.Button className="px-4 py-2 bg-gray-900 text-white rounded">
    {({ isOpen }) => (
      <>
        Menu
        <ChevronDown className={isOpen ? 'rotate-180' : ''} />
      </>
    )}
  </Dropdown.Button>

  <Dropdown.Items className="mt-2 bg-white border rounded-lg shadow-lg">
    <Dropdown.Item value="edit" className="px-4 py-2 hover:bg-gray-100">
      Edit
    </Dropdown.Item>
    <Dropdown.Item value="delete" disabled>
      Delete
    </Dropdown.Item>
  </Dropdown.Items>
</Dropdown>
```

**Hooks API:**
```tsx
import { useDropdown } from '@/lib/headless';

function CustomDropdown() {
  const {
    isOpen,
    getButtonProps,
    getMenuProps,
    getItemProps,
    containerRef
  } = useDropdown({
    onSelect: (value) => console.log(value)
  });

  return (
    <div ref={containerRef}>
      <button {...getButtonProps()}>Menu</button>
      {isOpen && (
        <ul {...getMenuProps()}>
          <li {...getItemProps({ value: '1' })}>Item 1</li>
          <li {...getItemProps({ value: '2' })}>Item 2</li>
        </ul>
      )}
    </div>
  );
}
```

**Features:**
- Click outside to close
- ESC key to close
- Keyboard navigation (Arrow keys, Enter)
- ARIA attributes
- Controlled/uncontrolled state
- Disabled items
- Custom trigger elements via 'as' prop

**Props:**

```tsx
// Dropdown
interface DropdownProps {
  open?: boolean;                    // Controlled state
  defaultOpen?: boolean;              // Uncontrolled default
  onOpenChange?: (open: boolean) => void;
  onSelect?: (value: any) => void;
  children: ReactNode | RenderProp<{ isOpen: boolean }>;
}

// Dropdown.Button
interface DropdownButtonProps {
  as?: ElementType;                   // Render as different element
  children: ReactNode | RenderProp<{ isOpen: boolean }>;
}

// Dropdown.Item
interface DropdownItemProps {
  value?: any;
  disabled?: boolean;
  onSelect?: () => void;
  as?: ElementType;
  children: ReactNode | RenderProp<{ active: boolean; disabled: boolean }>;
}
```

### Modal

Accessible modal/dialog with portal rendering, focus trap, and scroll lock.

**Usage:**
```tsx
<Modal open={isModalOpen} onOpenChange={setIsModalOpen}>
  {/* Backdrop */}
  <Modal.Overlay
    className="fixed inset-0 bg-black/50"
    dismissable={true}  // Click to close
  />

  {/* Container */}
  <div className="fixed inset-0 flex items-center justify-center p-4">
    {/* Content panel with focus trap */}
    <Modal.Panel className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
      <Modal.Title className="text-2xl font-bold mb-3">
        Modal Title
      </Modal.Title>

      <Modal.Description className="text-gray-600 mb-6">
        Modal description for accessibility
      </Modal.Description>

      <button onClick={() => setIsModalOpen(false)}>
        Close
      </button>
    </Modal.Panel>
  </div>
</Modal>
```

**Features:**
- Portal rendering to document.body
- Focus trap within modal
- Body scroll lock
- ESC key to close
- Overlay click to dismiss
- ARIA attributes (role, aria-modal, aria-labelledby, aria-describedby)
- Controlled/uncontrolled state
- Polymorphic components with 'as' prop

**Props:**

```tsx
interface ModalProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode | RenderProp<{ isOpen: boolean; close: () => void }>;
}

interface ModalOverlayProps {
  dismissable?: boolean;  // Click to close (default: true)
  as?: ElementType;
}
```

## Core Utilities

### Hooks

```tsx
// Click outside detection
const containerRef = useClickOutside<HTMLDivElement>(() => {
  console.log('Clicked outside');
});

// Keyboard navigation
const keyboardHandlers = useKeyboardNavigation({
  onEscape: () => console.log('ESC pressed'),
  onEnter: () => console.log('Enter pressed'),
  onArrowDown: () => console.log('Down arrow'),
  onArrowUp: () => console.log('Up arrow'),
});

// Focus trap
const ref = useFocusTrap<HTMLDivElement>(enabled);

// Controlled/uncontrolled state
const [value, setValue] = useControlledState(
  controlledValue,
  defaultValue,
  onChange
);

// Unique IDs for accessibility
const id = useId('my-component');

// Body scroll lock
useBodyScrollLock(locked);
```

### Types

```tsx
// Polymorphic component types
type PolymorphicComponentProps<E extends ElementType, P = {}> = ...

// Render props
type RenderProp<T> = (props: T) => ReactNode;

// Component state
interface ComponentState {
  open?: boolean;
  selected?: boolean;
  active?: boolean;
  disabled?: boolean;
  focused?: boolean;
}
```

## Architecture

### Design Principles

1. **Single Responsibility**: Each component has one clear purpose
2. **Open/Closed**: Open for extension via 'as' prop and render props
3. **Liskov Substitution**: Components can be swapped via polymorphic 'as'
4. **Interface Segregation**: Multiple API patterns (compound, hooks, render props)
5. **Dependency Inversion**: Components depend on abstractions (context, hooks)

### Folder Structure

```
lib/headless/
├── core/
│   ├── types.ts           # Shared TypeScript types
│   ├── context.ts         # Context creation utilities
│   └── hooks.ts           # Shared hooks
├── components/
│   ├── dropdown/
│   │   ├── Dropdown.tsx   # Compound component
│   │   ├── useDropdown.ts # Hook API
│   │   └── index.ts       # Public exports
│   ├── modal/
│   │   ├── Modal.tsx
│   │   └── index.ts
│   └── ...
└── index.ts               # Main library export
```

### Patterns Used

**1. Compound Components**
```tsx
<Dropdown>
  <Dropdown.Button />
  <Dropdown.Items>
    <Dropdown.Item />
  </Dropdown.Items>
</Dropdown>
```

**2. Render Props**
```tsx
<Dropdown.Button>
  {({ isOpen }) => isOpen ? 'Close' : 'Open'}
</Dropdown.Button>
```

**3. Hooks**
```tsx
const { isOpen, getButtonProps } = useDropdown();
```

**4. Polymorphic Components**
```tsx
<Dropdown.Button as="div" />  // Renders as div
<Dropdown.Button as={Link} to="/home" />  // Renders as custom component
```

**5. Context for State Sharing**
```tsx
// Internal context communication between compound components
const DropdownContext = createContext<DropdownState>();
```

## Best Practices

### Styling

Since components are headless, you have complete control:

```tsx
// Tailwind CSS
<Dropdown.Button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700" />

// CSS Modules
<Dropdown.Button className={styles.button} />

// CSS-in-JS (Styled Components, Emotion, etc.)
<Dropdown.Button as={StyledButton} />

// Inline styles
<Dropdown.Button style={{ padding: '8px 16px', background: 'blue' }} />
```

### Accessibility

Components handle accessibility automatically:

- ARIA attributes
- Keyboard navigation
- Focus management
- Screen reader support

Always provide semantic content:

```tsx
<Modal>
  <Modal.Title>Important title for screen readers</Modal.Title>
  <Modal.Description>Detailed description</Modal.Description>
</Modal>
```

### Performance

- Components use React.memo where appropriate
- Event handlers are memoized
- Refs prevent unnecessary re-renders
- Portal rendering isolates modal rendering

## TypeScript

Full type safety with generics:

```tsx
// Polymorphic types are inferred
<Dropdown.Button as="a" href="/home" />  // ✓ href is valid
<Dropdown.Button as="a" to="/home" />    // ✗ TypeScript error

// Custom components
<Dropdown.Button
  as={CustomLink}
  customProp="value"  // ✓ Custom props inferred
/>

// Render props
<Dropdown.Button>
  {({ isOpen }) => {
    // isOpen is typed as boolean
    return <span>{isOpen ? 'Open' : 'Closed'}</span>
  }}
</Dropdown.Button>
```

## Development

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm dev

# Build for production
pnpm build

# Type check
pnpm tsc --noEmit

# Run linter
pnpm lint
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Roadmap

- [ ] Tabs component
- [ ] Accordion component
- [ ] Combobox (autocomplete)
- [ ] Select component
- [ ] Popover component
- [ ] Tooltip component
- [ ] Radio Group
- [ ] Checkbox Group
- [ ] Switch/Toggle
- [ ] Slider

## Inspiration

This library is inspired by:

- [Headless UI](https://headlessui.com/) - Tailwind Labs
- [Radix UI](https://www.radix-ui.com/) - Modulz
- [Reach UI](https://reach.tech/) - Ryan Florence
- [Ariakit](https://ariakit.org/) - Diego Haz

## License

MIT

## Contributing

Contributions are welcome! Please follow SOLID principles and include:

- TypeScript types
- Accessibility features
- JSDoc documentation
- Examples

---

**Built with ❤️ following headless component principles • TypeScript • React • SOLID • Accessibility First**
