import React from "react";
import "./Stocks.css";

const CancelConfirmationModal = ({
  order,
  onConfirm,
  onClose,
  isSubmitting,
}) => {
  if (!order) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content cancel-modal">
        <h3>Cancel Order</h3>

        <p>Are you sure you want to cancel this order?</p>

        <p><strong>Symbol:</strong> {order.symbol}</p>
        <p><strong>Action:</strong> {order.action}</p>
        <p><strong>Quantity:</strong> {order.quantity}</p>

        <div className="modal-actions">
          <button
            className="modal-confirm-btn cancel-danger-btn"
            onClick={onConfirm}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Cancelling..." : "Confirm Cancel"}
          </button>

          <button
            className="modal-cancel-btn"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default CancelConfirmationModal;