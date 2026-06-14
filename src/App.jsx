import { useState } from "react";
import { Modal } from "./components/Modal/Modal.jsx";
import { useToast } from "./components/Toast/useToast.js";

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
    <div>
      <h1>PureUI React</h1>

      <button className="btn btn-primary btn-lg" onClick={() => setOpen(true)}>
        Open Modal
      </button>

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
      </div>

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

            <button className="btn btn-success btn-md" onClick={handleConfirm}>
              Confirm
            </button>
          </>
        }
      >
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deserunt,
          asperiores ratione consequuntur voluptatem numquam quod commodi ipsam
          debitis ipsum laudantium.
        </p>

        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deserunt,
          asperiores ratione consequuntur voluptatem numquam quod commodi ipsam
          debitis ipsum laudantium.
        </p>
      </Modal>
    </div>
  );
}
