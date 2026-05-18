import { useEffect, useState } from "react";

const MODAL_ROOT_ID = "modal-root";

function getOrCreateRoot() {
  let root = document.getElementById(MODAL_ROOT_ID);

  if (!root) {
    root = document.createElement("div");
    root.id = MODAL_ROOT_ID;
    document.body.appendChild(root);
  }

  return root;
}

export function useModalRoot() {
  const [root, setRoot] = useState(null);

  useEffect(() => {
    const el = getOrCreateRoot();
    setRoot(el);
  }, []);

  return root;
}
