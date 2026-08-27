# PureUI React

PureUI React is a reusable React component library built as part of my frontend development portfolio — a React port of the original vanilla JS PureUI library.

The project focuses on building accessible, reusable UI primitives while developing practical React skills around component composition, state management, context, keyboard interaction, and reusable component APIs. Every component follows its corresponding WAI-ARIA design pattern rather than approximating it, with real keyboard support and focus management instead of just the visual shell.

## Components

- [Accordion](#accordion)
- [Dropdown](#dropdown)
- [Modal](#modal)
- [Tabs](#tabs)
- [Toast](#toast)
- [Tooltip](#tooltip)

## Features

- Compound component APIs (`Accordion.Item`, `Tabs.Trigger`, `Dropdown.Menu`, etc.)
- Controlled and uncontrolled state, side by side (Tabs)
- React Context for internal wiring, with a `use*` hook per component
- Full keyboard navigation — arrow keys, Home/End, Escape, roving `tabindex`
- Focus management: focus trapping (Modal), auto-refocus on close (Dropdown, Tooltip), focus restoration (Modal)
- Accessible by pattern, not just by attribute — `aria-expanded`, `aria-controls`, `aria-selected`, `aria-describedby`, `role="alert"` vs `role="status"`, live regions
- Portal-based overlays (Modal, Dropdown, Tooltip) that render outside the app's DOM subtree
- A shared middleware-based positioning engine (`offset`, `flip`, `shift`, `arrow`, `hide`) driving Dropdown and Tooltip placement, with automatic viewport-edge flipping
- Automatic and manual tab activation, plus horizontal and vertical orientation
- Timers that pause on hover _and_ keyboard focus (Toast), not just one or the other
- Zero runtime dependencies outside React itself

## Accessibility patterns

| Component | WAI-ARIA pattern                 |
| --------- | -------------------------------- |
| Accordion | Disclosure (Accordion) Pattern   |
| Dropdown  | Menu Button Pattern              |
| Modal     | Dialog (Modal) Pattern           |
| Tabs      | Tabs Pattern                     |
| Toast     | Live Region (`status` / `alert`) |
| Tooltip   | Tooltip Pattern                  |

## Component Overview

### Accordion

Expandable content sections supporting both single- and multiple-open modes, with real `<button>` triggers and `aria-expanded`/`aria-controls` wired up automatically.

```jsx
<Accordion multiple defaultOpen={["intro"]}>
  <Accordion.Item value="intro">
    <Accordion.Header>What is PureUI?</Accordion.Header>
    <Accordion.Panel>
      A framework-agnostic component library, rebuilt in React.
    </Accordion.Panel>
  </Accordion.Item>

  <Accordion.Item value="installation" disabled>
    <Accordion.Header>Installation</Accordion.Header>
    <Accordion.Panel>Coming soon.</Accordion.Panel>
  </Accordion.Item>
</Accordion>
```

| Prop          | Component        | Type       | Default | Description                                 |
| ------------- | ---------------- | ---------- | ------- | ------------------------------------------- |
| `multiple`    | `Accordion`      | `boolean`  | `false` | Allow more than one panel open at once      |
| `defaultOpen` | `Accordion`      | `string[]` | `[]`    | Values of items open on mount               |
| `value`       | `Accordion.Item` | `string`   | —       | Unique identifier for the item              |
| `disabled`    | `Accordion.Item` | `boolean`  | `false` | Excludes the item from keyboard interaction |

### Dropdown

A trigger button paired with a floating action menu, positioned by the shared overlay engine.

```jsx
<Dropdown>
  <Dropdown.Trigger>Actions</Dropdown.Trigger>

  <Dropdown.Menu>
    <Dropdown.Item onSelect={() => console.log("Edit")}>Edit</Dropdown.Item>
    <Dropdown.Item>Duplicate</Dropdown.Item>
    <Dropdown.Item disabled>Archive (locked)</Dropdown.Item>
    <Dropdown.Item>Delete</Dropdown.Item>
  </Dropdown.Menu>
</Dropdown>
```

| Prop       | Component       | Type         | Default | Description                                       |
| ---------- | --------------- | ------------ | ------- | ------------------------------------------------- |
| `onSelect` | `Dropdown.Item` | `() => void` | —       | Called when the item is chosen                    |
| `disabled` | `Dropdown.Item` | `boolean`    | `false` | Excludes the item from keyboard nav and selection |

Keyboard: `ArrowDown`/`ArrowUp` on the trigger open the menu with the first/last item focused; `ArrowUp`/`ArrowDown`, `Home`, and `End` move through items inside; `Escape` or selecting an item closes the menu and returns focus to the trigger; `Tab` closes it without trapping focus.

### Modal

A focus-trapped dialog rendered through a portal, for confirmations, forms, or anything that needs the rest of the page to wait.

```jsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Delete Project"
  description="This action cannot be undone."
  footer={
    <>
      <button onClick={() => setIsOpen(false)}>Cancel</button>
      <button onClick={handleConfirm}>Confirm</button>
    </>
  }
>
  <p>Dialog body content goes here.</p>
</Modal>
```

| Prop          | Type         | Default | Description                                        |
| ------------- | ------------ | ------- | -------------------------------------------------- |
| `isOpen`      | `boolean`    | —       | Whether the dialog is open                         |
| `onClose`     | `() => void` | —       | Called on overlay click, close button, or `Escape` |
| `title`       | `string`     | —       | Rendered as the dialog's accessible name           |
| `description` | `string`     | —       | Rendered as the dialog's accessible description    |
| `footer`      | `ReactNode`  | —       | Typically action buttons                           |
| `children`    | `ReactNode`  | —       | Dialog body — scrolls internally if it overflows   |

Behavior: traps `Tab`/`Shift+Tab` inside the dialog, closes on `Escape`, locks background scroll (and restores the exact scroll position on close), and returns focus to whatever opened it.

### Tabs

A set of panels shown one at a time, with a roving `tabindex` so only the active trigger sits in the page's tab order.

```jsx
<Tabs defaultValue="overview" activationMode="automatic">
  <Tabs.List>
    <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
    <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
    <Tabs.Trigger value="settings" disabled>
      Settings
    </Tabs.Trigger>
  </Tabs.List>

  <Tabs.Panel value="overview">This is the project overview.</Tabs.Panel>
  <Tabs.Panel value="activity">Recent activity appears here.</Tabs.Panel>
  <Tabs.Panel value="settings">Locked for now.</Tabs.Panel>
</Tabs>
```

| Prop             | Component                     | Type                         | Default        | Description                                              |
| ---------------- | ----------------------------- | ---------------------------- | -------------- | -------------------------------------------------------- |
| `defaultValue`   | `Tabs`                        | `string`                     | —              | Initial active tab (uncontrolled)                        |
| `value`          | `Tabs`                        | `string`                     | —              | Active tab (controlled)                                  |
| `onValueChange`  | `Tabs`                        | `(value: string) => void`    | —              | Called on every tab change                               |
| `orientation`    | `Tabs`                        | `"horizontal" \| "vertical"` | `"horizontal"` | Which arrow keys navigate the list                       |
| `activationMode` | `Tabs`                        | `"automatic" \| "manual"`    | `"automatic"`  | Whether arrow keys select immediately or just move focus |
| `value`          | `Tabs.Trigger` / `Tabs.Panel` | `string`                     | —              | Matches a trigger to its panel                           |
| `disabled`       | `Tabs.Trigger`                | `boolean`                    | `false`        | Excludes the tab from keyboard nav                       |

In automatic mode, arrow keys switch the active panel immediately. In manual mode, arrow keys only move focus between triggers — `Enter` or `Space` commits the selection.

### Toast

Short-lived, non-blocking feedback, announced through a live region so screen reader users hear it without losing their place.

```jsx
// once, near the root of the app
<ToastProvider placement="top-right">
  <App />
</ToastProvider>;

// anywhere inside
const toast = useToast();

toast.show({
  type: "success",
  title: "File deleted",
  message: "Your project has been deleted.",
  action: { label: "Undo", onClick: handleUndo },
});
```

| `show()` option | Type                                          | Default  | Description                                         |
| --------------- | --------------------------------------------- | -------- | --------------------------------------------------- |
| `title`         | `string`                                      | `""`     | Toast heading                                       |
| `message`       | `string`                                      | `""`     | Toast body                                          |
| `type`          | `"info" \| "success" \| "warning" \| "error"` | `"info"` | Visual style, and `role="alert"` vs `role="status"` |
| `duration`      | `number`                                      | `4000`   | Milliseconds before auto-dismiss                    |
| `action`        | `{ label, onClick }`                          | —        | Optional inline action button                       |

| `ToastProvider` prop | Type                                                                                              | Default       | Description                   |
| -------------------- | ------------------------------------------------------------------------------------------------- | ------------- | ----------------------------- |
| `placement`          | `"top-right" \| "top-left" \| "top-center" \| "bottom-right" \| "bottom-left" \| "bottom-center"` | `"top-right"` | Where the toast stack renders |

`error` toasts use `role="alert"` so they interrupt and announce immediately; every other type uses `role="status"` and waits for a pause in speech. The dismissal timer pauses on hover _and_ keyboard focus, so tabbing to a toast's action button won't have it disappear mid-interaction.

### Tooltip

A short description tied to its trigger with `aria-describedby`, shown on hover or keyboard focus and positioned by the same overlay engine as Dropdown.

```jsx
<Tooltip content="Delete this project" placement="top">
  <button className="btn btn-danger">Delete</button>
</Tooltip>
```

| Prop        | Type                                     | Default | Description                                             |
| ----------- | ---------------------------------------- | ------- | ------------------------------------------------------- |
| `content`   | `ReactNode`                              | —       | Tooltip text                                            |
| `placement` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | Preferred side — flips automatically if there's no room |
| `children`  | `ReactElement`                           | —       | A single focusable element (e.g. a button)              |

`Escape` dismisses the tooltip without moving focus away. Content wraps within a max width instead of overflowing the edge of the screen.

## Overlay engine

Dropdown and Tooltip share a small middleware-based positioning engine rather than each implementing their own placement math:

- `offset(distance)` — gap between trigger and overlay
- `flip()` — switches to the opposite side when there's no room
- `shift({ padding })` — nudges the overlay back inside the viewport
- `arrow({ padding })` — computes the arrow's position along the overlay's edge
- `hide({ padding })` — hides the overlay when its trigger scrolls out of view

All positioning math runs in viewport-relative coordinates and converts to document-relative coordinates exactly once, at the end — keeping every middleware consistent regardless of how far the page has scrolled.
