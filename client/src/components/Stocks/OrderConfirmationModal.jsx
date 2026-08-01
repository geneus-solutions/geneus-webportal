import "./OrderConfirmationModal.css";

const OrderConfirmationModal = ({
  stock,
  action,
  capital,
  quantity,
  onConfirm,
  onClose,
  isSubmitting
}) => {
  if (!stock) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Confirm Order</h3>

        <p>
          <strong>Symbol:</strong> {stock.symbol}
        </p>

        <p>
          <strong>Price:</strong> ₹{stock.price}
        </p>

        <p>
          <strong>Capital:</strong> ₹{capital}
        </p>

        <p>
          <strong>Quantity:</strong> {quantity}
        </p>

        <p>
          <strong>Action:</strong> {action}
        </p>

        <div className="modal-actions">
          <button className="confirm-btn"
           disabled={isSubmitting}
           onClick={onConfirm}>
            {isSubmitting ? "Placing Order..." : "Confirm"}
          </button>

          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationModal;
