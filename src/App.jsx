import { useState } from "react";
import { Modal } from "./components/Modal/Modal.jsx";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <h1>PureUI React</h1>

      <button className="btn btn-primary btn-lg" onClick={() => setOpen(true)}>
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
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>

            <button className="btn btn-success btn-md">Confirm</button>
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
