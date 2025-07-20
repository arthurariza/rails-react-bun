import { useState } from "react";
import { Modal } from "../components/Modal";

export const ModalPage = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <h1>Modal Page</h1>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      {isOpen && (
        <Modal
          title="Modal Title"
          onClose={() => setIsOpen(false)}
          open={isOpen}
        >
          Modal Body
          <button onClick={() => setIsOpen(false)}>Close</button>
        </Modal>
      )}
    </>
  );
};
