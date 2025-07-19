import { ReactNode } from "react";
import { createPortal } from "react-dom";

type ModalProps = {
  title: string;
  children: ReactNode;
  onClose: () => void;
};

export const Modal = ({ title, children, onClose }: ModalProps) => {
  const modalRoot = document.body;

  return createPortal(
    <div className="flex justify-center items-center fixed top-0 left-0 right-0 bottom-0 bg-gray-100">
      <div>
        <h2>{title}</h2>
        <button onClick={() => onClose()}>Close</button>
      </div>
      <div className="mt-4 text-center p-20">{children}</div>
    </div>,
    modalRoot,
  );
};
