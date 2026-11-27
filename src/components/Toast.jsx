import React, { useEffect } from "react";
import { CheckCircle2, Mail, Copy, AlertCircle, X } from "lucide-react";

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const getIcon = () => {
    switch (toast.type) {
      case "success":
        return <CheckCircle2 size={18} className="toast-icon toast-icon-success" />;
      case "mail":
        return <Mail size={18} className="toast-icon toast-icon-mail" />;
      case "copy":
        return <Copy size={18} className="toast-icon toast-icon-copy" />;
      case "warning":
        return <AlertCircle size={18} className="toast-icon toast-icon-warning" />;
      default:
        return <CheckCircle2 size={18} className="toast-icon toast-icon-success" />;
    }
  };

  return (
    <div className="portfolio-toast-container" role="status" aria-live="polite">
      <div className={`portfolio-toast toast-${toast.type || "success"}`}>
        <div className="toast-icon-wrapper">{getIcon()}</div>
        <div className="toast-content">
          {toast.title && <h5 className="toast-title">{toast.title}</h5>}
          <p className="toast-message">{toast.message}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="toast-close-btn"
          aria-label="Close notification"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
