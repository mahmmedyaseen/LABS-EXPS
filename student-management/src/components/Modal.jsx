import { useEffect, useRef } from "react";

function Modal({ open, onClose, children }) {
  const modalRef = useRef(null);

  useEffect(() => {
    if (open) {
      modalRef.current?.focus();

      function handleKeyDown(e) {
        if (e.key === "Escape") {
          onClose();
        }
      }

      document.addEventListener("keydown", handleKeyDown);

      return () => {
        document.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="overlay"
      onClick={onClose}
    >
      <div
        className="modal"
        ref={modalRef}
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} aria-label="Close dialog">
          X
        </button>

        <div id="modal-title">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;