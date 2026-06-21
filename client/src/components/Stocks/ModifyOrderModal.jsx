import React, { useEffect, useState } from "react";
import "./Stocks.css";

const ModifyOrderModal = ({ order, onClose, onSave, isSubmitting }) => {
  const [capital, setCapital] = useState(order?.capital || 0);
  const [quantity, setQuantity] = useState(order?.quantity || 0);
  const [stopLoss, setStopLoss] = useState(order?.stopLoss || "");
  const [target, setTarget] = useState(order?.target || "");

  useEffect(() => {
    if (order) {
      setCapital(order.capital || 0);
      setQuantity(order.quantity || 0);
      setStopLoss(order.stopLoss || "");
      setTarget(order.target || "");
    }
  }, [order]);

  const handleSubmit = () => {
    onSave({
      capital: Number(capital),
      quantity: Number(quantity),
      stopLoss: stopLoss === "" ? null : Number(stopLoss),
      target: target === "" ? null : Number(target),
    });
  };

  if (!order) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content modify-modal">
        <h3>Modify Order</h3>

        <p><strong>Symbol:</strong> {order.symbol}</p>
        <p><strong>Action:</strong> {order.action}</p>
        <p><strong>Price:</strong> ₹{order.price}</p>

        <div className="modal-field">
          <label>Capital</label>
          <input
            type="number"
            value={capital}
            onChange={(e) => setCapital(e.target.value)}
          />
        </div>

        <div className="modal-field">
          <label>Quantity</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>

        <div className="modal-field">
          <label>Stop Loss</label>
          <input
            type="number"
            value={stopLoss}
            onChange={(e) => setStopLoss(e.target.value)}
            placeholder="Enter stop loss"
          />
        </div>

        <div className="modal-field">
          <label>Target</label>
          <input
            type="number"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="Enter target"
          />
        </div>

        <div className="modal-actions">
          <button
            className="modal-confirm-btn"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Save"}
          </button>

          <button
            className="modal-cancel-btn"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModifyOrderModal;