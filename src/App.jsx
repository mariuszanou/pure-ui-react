import { useState } from "react";
import { Modal } from "./components/Modal/Modal.jsx";
import { useToast } from "./components/Toast/useToast.js";
import { Accordion } from "./components/Accordion";
import { Tooltip } from "./components/Tooltip";
import { Dropdown } from "./components/Dropdown";
import { Tabs } from "./components/Tabs/Tabs.jsx";

export default function App() {
  const [open, setOpen] = useState(false);

  const toast = useToast();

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
    <main>
      <h1>PureUI React</h1>

      {/* Modal */}
      <section>
        <h2>Modal</h2>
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
              <button className="btn btn-danger btn-md" onClick={handleCancel}>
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
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deserunt,
            asperiores ratione consequuntur voluptatem numquam quod commodi
            ipsam debitis ipsum laudantium.
          </p>

          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deserunt,
            asperiores ratione consequuntur voluptatem numquam quod commodi
            ipsam debitis ipsum laudantium.
          </p>
        </Modal>
      </section>

      {/* Toast */}
      <section>
        <h2>Toast</h2>
        <div style={{ marginTop: "24px" }}>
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

          {/* Duration */}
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

          {/* Action */}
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

          {/* Multiple Toast (Stacking) */}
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
      </section>

      {/* Accordion */}
      <section>
        <h2>Accordion</h2>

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
            <Accordion.Header>React Support</Accordion.Header>

            <Accordion.Panel>
              Built with modern React patterns including Context, Hooks, and
              compound components.
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </section>

      {/* Tooltip */}
      <section>
        <h2>Tooltip</h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            alignItems: "center",
          }}
        >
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
      </section>

      {/* Dropdown */}
      <section>
        <h2>Dropdown</h2>

        <Dropdown>
          <Dropdown.Trigger>Actions</Dropdown.Trigger>

          <Dropdown.Menu>
            <Dropdown.Item onSelect={() => console.log("Edit selected")}>
              Edit
            </Dropdown.Item>

            <Dropdown.Item>Duplicate</Dropdown.Item>

            <Dropdown.Item>Delete</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </section>

      {/* Tabs */}
      <section>
        <h2>Tabs</h2>

        <h3>Automatic Activation</h3>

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

        <br />
        <br />

        <h3>Manual Activation</h3>

        <Tabs defaultValue="account" activationMode="manual">
          <Tabs.List>
            <Tabs.Trigger value="account">Account</Tabs.Trigger>

            <Tabs.Trigger value="security">Security</Tabs.Trigger>

            <Tabs.Trigger value="notifications">Notifications</Tabs.Trigger>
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
      </section>
    </main>
  );
}
