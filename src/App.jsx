import { useEffect, useState } from "react";
import { useToast } from "./components/Toast/useToast.js";

import { Accordion, Dropdown, Modal, Tabs, Toast, Tooltip } from "./index.js";

import "./styles/demo.css";

const NAV_ITEMS = [
  { id: "modal", label: "Modal" },
  { id: "toast", label: "Toast" },
  { id: "accordion", label: "Accordion" },
  { id: "tooltip", label: "Tooltip" },
  { id: "dropdown", label: "Dropdown" },
  { id: "tabs", label: "Tabs" },
];

function SpecPlate({ index, name, pattern, tags }) {
  return (
    <div className="spec-plate">
      <span className="spec-plate__index">{index}</span>

      <div className="spec-plate__meta">
        <h2>{name}</h2>
        <p className="spec-plate__pattern">{pattern}</p>
      </div>

      <div className="spec-plate__tags">
        {tags.map((tag) => (
          <span key={tag} className="spec-plate__tag">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [longOpen, setLongOpen] = useState(false);
  const [activeId, setActiveId] = useState(NAV_ITEMS[0].id);

  const toast = useToast();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  function handleConfirm() {
    toast.show({
      type: "success",
      title: "Success",
      message: "Project deleted successfully",
    });
    setOpen(false);
  }

  function handleCancel() {
    toast.show({
      type: "info",
      title: "Cancelled",
      message: "Delete operation cancelled",
    });
    setOpen(false);
  }

  return (
    <div className="demo-page">
      <div className="demo-layout">
        <nav className="demo-nav" aria-label="Component sections">
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`demo-nav__link ${
                activeId === item.id ? "is-active" : ""
              }`}
            >
              <span className="demo-nav__index">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          ))}
        </nav>

        <main className="demo-content">
          <header className="demo-hero">
            <p className="demo-hero__eyebrow">PureUI · React edition</p>

            <h1 className="demo-hero__title">
              Built by hand,
              <span>assembled to spec.</span>
            </h1>

            <p className="demo-hero__desc">
              A framework-agnostic component library, rebuilt in React. Every
              piece here follows the same spec: zero dependencies, full keyboard
              support, and WAI-ARIA compliance out of the box.
            </p>

            <div className="demo-hero__tags">
              <span className="tag">Zero dependencies</span>
              <span className="tag">WAI-ARIA compliant</span>
              <span className="tag">Composable API</span>
              <span className="tag">Keyboard-first</span>
            </div>
          </header>

          {/* Modal */}
          <section className="demo-section" id="modal">
            <SpecPlate
              index="01"
              name="Modal"
              pattern="WAI-ARIA: Dialog (Modal) Pattern"
              tags={["Focus trap", "Escape to close", "Restores focus"]}
            />

            <p className="demo-section__desc">
              A focus-trapped dialog for confirmations, forms, and anything that
              needs the rest of the page to wait. <code>Tab</code> cycles inside
              it, <code>Escape</code> closes it, and closing it — either way —
              hands focus back to whatever opened it.
            </p>

            <div className="stage">
              <span className="stage__label">Confirmation dialog</span>
              <div className="stage__content">
                <button
                  className="btn btn-primary btn-lg"
                  onClick={() => setOpen(true)}
                >
                  Open Modal
                </button>

                <Modal
                  isOpen={open}
                  onClose={() => setOpen(false)}
                  title="Delete Project"
                  description="This action cannot be undone."
                  footer={
                    <>
                      <button
                        className="btn btn-danger btn-md"
                        onClick={handleCancel}
                      >
                        Cancel
                      </button>

                      <button
                        className="btn btn-success btn-md"
                        onClick={handleConfirm}
                      >
                        Confirm
                      </button>
                    </>
                  }
                >
                  <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Deserunt, asperiores ratione consequuntur voluptatem numquam
                    quod commodi ipsam debitis ipsum laudantium.
                  </p>

                  <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Deserunt, asperiores ratione consequuntur voluptatem numquam
                    quod commodi ipsam debitis ipsum laudantium.
                  </p>
                </Modal>
              </div>
            </div>

            <div className="variant">
              <span className="variant__flag">Keyboard</span>
              <div className="variant__body">
                <h3>Trapped, not just styled</h3>
                <p>
                  Tab and Shift+Tab cycle only through the dialog's own buttons
                  — they can't reach the page behind it. Escape closes it from
                  anywhere inside.
                </p>
              </div>
            </div>

            <div className="variant">
              <span className="variant__flag">Scroll lock</span>
              <div className="variant__body">
                <h3>The page behind it stays put</h3>
                <p>
                  Background scrolling is locked while the dialog is open, and
                  your scroll position is restored exactly once it closes — no
                  jump to the top.
                </p>
              </div>
            </div>

            <div className="stage">
              <span className="stage__label">Long content</span>
              <div className="stage__content">
                <button
                  className="btn btn-secondary btn-md"
                  onClick={() => setLongOpen(true)}
                >
                  Open Changelog
                </button>

                <Modal
                  isOpen={longOpen}
                  onClose={() => setLongOpen(false)}
                  title="What's new"
                  description="A running log of recent changes."
                  footer={
                    <button
                      className="btn btn-primary btn-md"
                      onClick={() => setLongOpen(false)}
                    >
                      Done
                    </button>
                  }
                >
                  <div className="scroll-content">
                    <p>
                      <strong>v2.4</strong> — Accordion panels now animate
                      height instead of snapping open, and disabled items are
                      skipped by keyboard navigation entirely.
                    </p>
                    <p>
                      <strong>v2.3</strong> — Dropdown menus reposition
                      correctly at any scroll offset, and selecting an item
                      returns focus to the trigger.
                    </p>
                    <p>
                      <strong>v2.2</strong> — Tooltips are announced via{" "}
                      <code>aria-describedby</code> on both hover and keyboard
                      focus, and dismiss on Escape.
                    </p>
                    <p>
                      <strong>v2.1</strong> — Modal dialogs trap focus, lock
                      background scroll, and restore both on close.
                    </p>
                    <p>
                      <strong>v2.0</strong> — Full rewrite from vanilla JS to
                      React, keeping the same zero-dependency,
                      accessibility-first foundation.
                    </p>
                  </div>
                </Modal>
              </div>
            </div>
          </section>

          {/* Toast */}
          <section className="demo-section" id="toast">
            <SpecPlate
              index="02"
              name="Toast"
              pattern="WAI-ARIA: Live Region (status / alert)"
              tags={["Stackable", "Auto-dismiss", "Actionable"]}
            />

            <p className="demo-section__desc">
              Short-lived, non-blocking feedback for the outcome of an action.
              Announced through a live region so screen reader users hear it
              without losing their place.
            </p>

            <div className="stage">
              <span className="stage__label">Types</span>
              <div className="stage__content">
                <button
                  className="btn btn-success btn-md"
                  onClick={() =>
                    toast.show({
                      type: "success",
                      title: "Success",
                      message: "Success message",
                    })
                  }
                >
                  Success Toast
                </button>

                <button
                  className="btn btn-danger btn-md"
                  onClick={() =>
                    toast.show({
                      type: "error",
                      title: "Error",
                      message: "Error message",
                    })
                  }
                >
                  Error Toast
                </button>

                <button
                  className="btn btn-primary btn-md"
                  onClick={() =>
                    toast.show({
                      type: "info",
                      title: "Info",
                      message: "Info message",
                    })
                  }
                >
                  Info Toast
                </button>

                <button
                  className="btn btn-warning btn-md"
                  onClick={() =>
                    toast.show({
                      type: "warning",
                      title: "Warning",
                      message: "Please review your changes before continuing.",
                    })
                  }
                >
                  Warning Toast
                </button>
              </div>
            </div>

            <div className="variant">
              <span className="variant__flag">Errors</span>
              <div className="variant__body">
                <h3>Interrupts, doesn't just appear</h3>
                <p>
                  Error toasts use <code>role="alert"</code> so a screen reader
                  announces them right away; every other type uses{" "}
                  <code>role="status"</code> and waits politely for a pause in
                  speech.
                </p>
              </div>
            </div>

            <div className="variant">
              <span className="variant__flag">Hover & focus</span>
              <div className="variant__body">
                <h3>Pauses either way</h3>
                <p>
                  The dismissal timer pauses on mouse hover <em>and</em> on
                  keyboard focus — tabbing to a toast's action button won't have
                  it vanish out from under you mid-interaction.
                </p>
              </div>
            </div>

            <div className="stage">
              <span className="stage__label">Duration, actions & stacking</span>
              <div className="stage__content">
                <button
                  className="btn btn-secondary btn-md"
                  onClick={() =>
                    toast.show({
                      type: "info",
                      title: "Long Duration",
                      message: "This toast stays visible for 10 seconds.",
                      duration: 10000,
                    })
                  }
                >
                  Long Toast
                </button>

                <button
                  className="btn btn-primary btn-md"
                  onClick={() =>
                    toast.show({
                      type: "success",
                      title: "File Deleted",
                      message: "Your project has been deleted.",
                      action: {
                        label: "Undo",
                        onClick: () => {
                          toast.show({
                            type: "info",
                            title: "Restored",
                            message: "Project restored successfully.",
                          });
                        },
                      },
                    })
                  }
                >
                  Toast with Action
                </button>

                <button
                  className="btn btn-dark btn-md"
                  onClick={() => {
                    ["One", "Two", "Three", "Four"].forEach((label, index) => {
                      setTimeout(() => {
                        toast.show({
                          type: "info",
                          title: `Toast ${label}`,
                          message: `Stacked notification ${label}`,
                        });
                      }, index * 150);
                    });
                  }}
                >
                  Stack Demo
                </button>
              </div>
            </div>
          </section>

          {/* Accordion */}
          <section className="demo-section" id="accordion">
            <SpecPlate
              index="03"
              name="Accordion"
              pattern="WAI-ARIA: Disclosure (Accordion) Pattern"
              tags={["Multi-open", "Single-open", "Keyboard nav"]}
            />

            <p className="demo-section__desc">
              A vertically stacked set of disclosure panels. Each header is a
              real <code>button</code> with <code>aria-expanded</code> and{" "}
              <code>aria-controls</code>, so state is announced correctly
              without any extra markup on your part.
            </p>

            <div className="stage">
              <span className="stage__label">Multiple: true (default)</span>
              <div className="stage__content stage__content--block">
                <Accordion multiple defaultOpen={["intro"]}>
                  <Accordion.Item value="intro">
                    <Accordion.Header>What is PureUI?</Accordion.Header>
                    <Accordion.Panel>
                      PureUI is a framework-agnostic UI library built with
                      accessibility, performance, and composability in mind.
                    </Accordion.Panel>
                  </Accordion.Item>

                  <Accordion.Item value="installation">
                    <Accordion.Header>Installation</Accordion.Header>
                    <Accordion.Panel>npm install @pureui/react</Accordion.Panel>
                  </Accordion.Item>

                  <Accordion.Item value="react">
                    <Accordion.Header>React support</Accordion.Header>
                    <Accordion.Panel>
                      Built with modern React patterns including Context, Hooks,
                      and compound components.
                    </Accordion.Panel>
                  </Accordion.Item>
                </Accordion>
              </div>
            </div>

            <div className="variant">
              <span className="variant__flag">multiple: true</span>
              <div className="variant__body">
                <h3>Multi-open mode</h3>
                <p>
                  Opening a panel doesn't close the others. Good for FAQs and
                  reference content, where more than one section might be
                  relevant at the same time.
                </p>
              </div>
            </div>

            <div className="variant">
              <span className="variant__flag">multiple: false</span>
              <div className="variant__body">
                <h3>Single-open mode</h3>
                <p>
                  Opening a panel closes whichever one was open before it. Good
                  for stepped or mutually-exclusive content, like a settings
                  menu or a checkout flow.
                </p>
              </div>
            </div>

            <div className="stage">
              <span className="stage__label">Multiple: false</span>
              <div className="stage__content stage__content--block">
                <Accordion defaultOpen={["step1"]}>
                  <Accordion.Item value="step1">
                    <Accordion.Header>
                      Step 1 — Choose your plan
                    </Accordion.Header>
                    <Accordion.Panel>
                      Pick the plan that fits your team. You can change this
                      later from account settings.
                    </Accordion.Panel>
                  </Accordion.Item>

                  <Accordion.Item value="step2">
                    <Accordion.Header>
                      Step 2 — Add your details
                    </Accordion.Header>
                    <Accordion.Panel>
                      We just need a name and an email to get your workspace
                      running.
                    </Accordion.Panel>
                  </Accordion.Item>

                  <Accordion.Item value="step3" disabled>
                    <Accordion.Header>
                      Step 3 — Invite your team
                    </Accordion.Header>
                    <Accordion.Panel>
                      Available once your workspace has been created.
                    </Accordion.Panel>
                  </Accordion.Item>
                </Accordion>
              </div>
            </div>
          </section>

          {/* Tooltip */}
          <section className="demo-section" id="tooltip">
            <SpecPlate
              index="04"
              name="Tooltip"
              pattern="WAI-ARIA: Tooltip Pattern"
              tags={["Hover", "Focus", "Escape to dismiss"]}
            />

            <p className="demo-section__desc">
              A short description tied to its trigger with{" "}
              <code>aria-describedby</code>, so it's announced whether it was
              triggered by a mouse or a keyboard. <code>Escape</code> dismisses
              it without moving focus away.
            </p>

            <div className="stage">
              <span className="stage__label">4 placements</span>
              <div className="stage__content">
                <Tooltip content="Delete this project" placement="top">
                  <button className="btn btn-danger btn-md">Delete</button>
                </Tooltip>

                <Tooltip content="Save your changes" placement="right">
                  <button className="btn btn-success btn-md">Save</button>
                </Tooltip>

                <Tooltip content="Undo" placement="bottom">
                  <button className="btn btn-blue btn-md">Undo</button>
                </Tooltip>

                <Tooltip content="Restore" placement="left">
                  <button className="btn btn-secondary btn-md">Restore</button>
                </Tooltip>
              </div>
            </div>

            <div className="variant">
              <span className="variant__flag">Keyboard</span>
              <div className="variant__body">
                <h3>Tab to it, not just hover</h3>
                <p>
                  Every trigger above responds to focus the same way it responds
                  to a mouse — try tabbing through them instead of hovering.
                </p>
              </div>
            </div>

            <div className="variant">
              <span className="variant__flag">Long content</span>
              <div className="variant__body">
                <h3>Wraps, doesn't overflow</h3>
                <p>
                  Content wraps within a max width instead of spilling past the
                  edge of the screen.
                </p>
              </div>
            </div>

            <div className="stage">
              <span className="stage__label">Longer content</span>
              <div className="stage__content">
                <Tooltip
                  content="This one has more to say than a short label — it wraps cleanly instead of running off the edge of the screen."
                  placement="top"
                >
                  <button className="btn btn-secondary btn-md">
                    Hover for details
                  </button>
                </Tooltip>
              </div>
            </div>
          </section>

          {/* Dropdown */}
          <section className="demo-section" id="dropdown">
            <SpecPlate
              index="05"
              name="Dropdown"
              pattern="WAI-ARIA: Menu Button Pattern"
              tags={["Arrow-key nav", "Auto-refocus", "Tab to close"]}
            />

            <p className="demo-section__desc">
              A trigger button paired with a floating menu of actions. Arrow
              keys move through items, <code>Home</code>/<code>End</code> jump
              to the ends, and selecting an item — or pressing{" "}
              <code>Escape</code> — returns focus to the trigger.
            </p>

            <div className="stage">
              <span className="stage__label">Basic menu</span>
              <div className="stage__content">
                <Dropdown>
                  <Dropdown.Trigger>Actions</Dropdown.Trigger>

                  <Dropdown.Menu>
                    <Dropdown.Item
                      onSelect={() => console.log("Edit selected")}
                    >
                      Edit
                    </Dropdown.Item>

                    <Dropdown.Item>Duplicate</Dropdown.Item>

                    <Dropdown.Item>Delete</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </div>

            <div className="variant">
              <span className="variant__flag">Arrow keys</span>
              <div className="variant__body">
                <h3>Opens focused, not just open</h3>
                <p>
                  Pressing ArrowDown on the trigger opens the menu with the
                  first item focused; ArrowUp opens it with the last item
                  focused — so keyboard users never have to hunt for where focus
                  landed.
                </p>
              </div>
            </div>

            <div className="variant">
              <span className="variant__flag">Disabled items</span>
              <div className="variant__body">
                <h3>Skipped, not just styled</h3>
                <p>
                  A disabled item is excluded from arrow-key navigation
                  entirely, not just visually dimmed — arrows, Home, and End all
                  skip over it.
                </p>
              </div>
            </div>

            <div className="stage">
              <span className="stage__label">With a disabled item</span>
              <div className="stage__content">
                <Dropdown>
                  <Dropdown.Trigger>Manage</Dropdown.Trigger>

                  <Dropdown.Menu>
                    <Dropdown.Item>Rename</Dropdown.Item>
                    <Dropdown.Item>Move</Dropdown.Item>
                    <Dropdown.Item disabled>Archive (locked)</Dropdown.Item>
                    <Dropdown.Item
                      onSelect={() => console.log("Delete selected")}
                    >
                      Delete
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </div>
          </section>

          {/* Tabs */}
          <section className="demo-section" id="tabs">
            <SpecPlate
              index="06"
              name="Tabs"
              pattern="WAI-ARIA: Tabs Pattern"
              tags={["Automatic", "Manual", "Vertical"]}
            />

            <p className="demo-section__desc">
              A set of panels shown one at a time, switched by an associated
              list of triggers, with a roving <code>tabindex</code> so only the
              active trigger sits in the page's tab order.
            </p>

            <div className="stage">
              <span className="stage__label">Activation: automatic</span>
              <div className="stage__content stage__content--block">
                <Tabs defaultValue="overview" activationMode="automatic">
                  <Tabs.List>
                    <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
                    <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
                    <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
                  </Tabs.List>

                  <Tabs.Panel value="overview">
                    <h4>Overview</h4>
                    <p>This is the project overview.</p>
                  </Tabs.Panel>

                  <Tabs.Panel value="activity">
                    <h4>Activity</h4>
                    <p>Recent project activity appears here.</p>
                  </Tabs.Panel>

                  <Tabs.Panel value="settings">
                    <h4>Settings</h4>
                    <p>Configure your project settings here.</p>
                  </Tabs.Panel>
                </Tabs>
              </div>
            </div>

            <div className="variant">
              <span className="variant__flag">Automatic</span>
              <div className="variant__body">
                <h3>Arrow keys select immediately</h3>
                <p>
                  Moving focus with the arrow keys switches the panel right away
                  — good for a short list where switching is cheap.
                </p>
              </div>
            </div>

            <div className="variant">
              <span className="variant__flag">Manual</span>
              <div className="variant__body">
                <h3>Arrow keys just move focus</h3>
                <p>
                  Arrow keys move between triggers without switching anything;{" "}
                  <code>Enter</code> or <code>Space</code> commits the selection
                  — safer when switching is expensive, like triggering a network
                  request.
                </p>
              </div>
            </div>

            <div className="stage">
              <span className="stage__label">Activation: manual</span>
              <div className="stage__content stage__content--block">
                <Tabs defaultValue="account" activationMode="manual">
                  <Tabs.List>
                    <Tabs.Trigger value="account">Account</Tabs.Trigger>
                    <Tabs.Trigger value="security">Security</Tabs.Trigger>
                    <Tabs.Trigger value="notifications">
                      Notifications
                    </Tabs.Trigger>
                  </Tabs.List>

                  <Tabs.Panel value="account">
                    <h4>Account</h4>
                    <p>Manage your account information.</p>
                  </Tabs.Panel>

                  <Tabs.Panel value="security">
                    <h4>Security</h4>
                    <p>Manage passwords and security settings.</p>
                  </Tabs.Panel>

                  <Tabs.Panel value="notifications">
                    <h4>Notifications</h4>
                    <p>Configure notification preferences.</p>
                  </Tabs.Panel>
                </Tabs>
              </div>
            </div>

            <div className="variant">
              <span className="variant__flag">Orientation</span>
              <div className="variant__body">
                <h3>Arrow keys follow the axis</h3>
                <p>
                  A vertical tab list responds to ArrowUp/ArrowDown instead of
                  ArrowLeft/ArrowRight — Home and End still jump to the first
                  and last tab either way. Disabled tabs are skipped by all of
                  them.
                </p>
              </div>
            </div>

            <div className="stage">
              <span className="stage__label">
                Orientation: vertical, with a disabled tab
              </span>
              <div className="stage__content stage__content--block">
                <Tabs
                  defaultValue="general"
                  orientation="vertical"
                  activationMode="automatic"
                >
                  <Tabs.List>
                    <Tabs.Trigger value="general">General</Tabs.Trigger>
                    <Tabs.Trigger value="billing" disabled>
                      Billing (locked)
                    </Tabs.Trigger>
                    <Tabs.Trigger value="members">Members</Tabs.Trigger>
                  </Tabs.List>

                  <Tabs.Panel value="general">
                    <h4>General</h4>
                    <p>Workspace name, timezone, and default language.</p>
                  </Tabs.Panel>

                  <Tabs.Panel value="billing">
                    <h4>Billing</h4>
                    <p>Available once a payment method is added.</p>
                  </Tabs.Panel>

                  <Tabs.Panel value="members">
                    <h4>Members</h4>
                    <p>Invite teammates and manage their roles.</p>
                  </Tabs.Panel>
                </Tabs>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
