import React, { useState } from "react";
import "./Stocks.css";
import { toast } from "react-toastify";
import { useGetStocksQuery } from "../../features/Stocks/stocksApiSlice";
import OrderConfirmationModal from "./OrderConfirmationModal";
import ModifyOrderModal from "./ModifyOrderModal";
import CancelConfirmationModal from "./CancelConfirmationModal";

import {
  useGetOrdersQuery,
  useBuyOrderMutation,
  useShortOrderMutation,
  useSellOrderMutation,
  useCoverOrderMutation,
  useModifyOrderMutation,
  useCancelOrderMutation,
} from "../../features/Orders/ordersApiSlice";

const DEFAULT_CAPITAL = 700000;

const Stocks = () => {
  const { data, isLoading, error } = useGetStocksQuery();

  const {
    data: ordersData,
    isLoading: ordersLoading,
    error: ordersError,
  } = useGetOrdersQuery();

  const [buyOrderApi] = useBuyOrderMutation();
  const [shortOrderApi] = useShortOrderMutation();
  const [sellOrderApi] = useSellOrderMutation();
  const [coverOrderApi] = useCoverOrderMutation();
  const [modifyOrderApi] = useModifyOrderMutation();
  const [cancelOrderApi] = useCancelOrderMutation();

  const [capitalMap, setCapitalMap] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);
  const [selectedAction, setSelectedAction] = useState("");

  const [showModifyModal, setShowModifyModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isLoading) return <p>Loading stocks...</p>;
  if (error) return <p>Failed to load stocks</p>;

  const buyCandidates = data?.buyCandidates || [];
  const shortCandidates = data?.shortCandidates || [];
  const orders = ordersData?.orders || [];

  const getCapital = (symbol) => capitalMap[symbol] || DEFAULT_CAPITAL;

  const getQuantity = (capital, price) => {
    if (!capital || !price) return 0;
    return Math.floor(capital / price);
  };

  const handleCapitalChange = (symbol, value) => {
    setCapitalMap((prev) => ({
      ...prev,
      [symbol]: Number(value),
    }));
  };

  const openOrderModal = (stock, action) => {
    setSelectedStock(stock);
    setSelectedAction(action);
    setShowModal(true);
  };

  const handleConfirm = async () => {
    if (!selectedStock || !selectedAction) return;

    setIsSubmitting(true);

    try {
      const capital = getCapital(selectedStock.symbol);
      const quantity = getQuantity(capital, selectedStock.price);

      const payload = {
        symbol: selectedStock.symbol,
        price: selectedStock.price,
        capital,
        quantity,
      };

      if (selectedAction === "BUY") {
        await buyOrderApi(payload).unwrap();
        toast.success("BUY order placed successfully");
      } else if (selectedAction === "SHORT") {
        await shortOrderApi(payload).unwrap();
        toast.success("SHORT order placed successfully");
      }

      setShowModal(false);
      setSelectedStock(null);
      setSelectedAction("");
    } catch (error) {
      toast.error(error?.data?.message || "Failed to place order");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSell = async (orderId) => {
    try {
      await sellOrderApi({ orderId }).unwrap();
      toast.success("SELL executed successfully");
    } catch (error) {
      toast.error(error?.data?.message || "Failed to execute SELL");
    }
  };

  const handleCover = async (orderId) => {
    try {
      await coverOrderApi({ orderId }).unwrap();
      toast.success("COVER executed successfully");
    } catch (error) {
      toast.error(error?.data?.message || "Failed to execute COVER");
    }
  };

  const openModifyModal = (order) => {
    setSelectedOrder(order);
    setShowModifyModal(true);
  };

  const handleModifySave = async (updatedValues) => {
    if (!selectedOrder) return;

    setIsSubmitting(true);

    try {
      await modifyOrderApi({
        id: selectedOrder._id,
        ...updatedValues,
      }).unwrap();

      toast.success("Order modified successfully");
      setShowModifyModal(false);
      setSelectedOrder(null);
    } catch (error) {
      toast.error(error?.data?.message || "Failed to modify order");
    } finally {
      setIsSubmitting(false);
    }
  };

  const openCancelModal = (order) => {
    setSelectedOrder(order);
    setShowCancelModal(true);
  };

  const handleCancelConfirm = async () => {
    if (!selectedOrder) return;

    setIsSubmitting(true);

    try {
      await cancelOrderApi(selectedOrder._id).unwrap();
      toast.success("Order cancelled successfully");
      setShowCancelModal(false);
      setSelectedOrder(null);
    } catch (error) {
      toast.error(error?.data?.message || "Failed to cancel order");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="stocks-container">
      

      <div className="stocks-card">
        <h2 className="buy-title">🚀 BUY CANDIDATES</h2>

        <table className="stocks-table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Price</th>
              <th>Capital</th>
              <th>Quantity</th>
              <th>Momentum</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {buyCandidates.map((stock) => (
              <tr key={stock._id}>
                <td>{stock.symbol}</td>
                <td>₹{stock.price}</td>

                <td>
                  <input
                    type="number"
                    className="capital-input"
                    value={getCapital(stock.symbol)}
                    onChange={(e) =>
                      handleCapitalChange(stock.symbol, e.target.value)
                    }
                  />
                </td>

                <td>{getQuantity(getCapital(stock.symbol), stock.price)}</td>

                <td className="positive">{stock.momentum.toFixed(2)}%</td>

                <td>
                  <button
                    className="action-btn btn-buy"
                    onClick={() => openOrderModal(stock, "BUY")}
                  >
                    BUY
                  </button>
                  <button
                    className="action-btn btn-sell"
                    onClick={() => openOrderModal(stock, "SELL")}
                  >
                    SELL
                  </button>

                  <button
                    className="action-btn btn-modify"
                    onClick={() => openOrderModal(stock, "MODIFY")}
                  >
                    MODIFY
                  </button>

                  <button
                    className="action-btn btn-cancel"
                    onClick={() => openOrderModal(stock, "CANCEL")}
                  >
                    CANCEL
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="stocks-card mt-40">
        <h2 className="short-title">▼ SHORT CANDIDATES</h2>

        <table className="stocks-table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Price</th>
              <th>Capital</th>
              <th>Quantity</th>
              <th>Momentum</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {shortCandidates.map((stock) => (
              <tr key={stock._id}>
                <td>{stock.symbol}</td>
                <td>₹{stock.price}</td>

                <td>
                  <input
                    type="number"
                    className="capital-input"
                    value={getCapital(stock.symbol)}
                    onChange={(e) =>
                      handleCapitalChange(stock.symbol, e.target.value)
                    }
                  />
                </td>

                <td>{getQuantity(getCapital(stock.symbol), stock.price)}</td>

                <td className="negative">{stock.momentum.toFixed(2)}%</td>

                <td>
                  <button
                    className="action-btn btn-short"
                    onClick={() => openOrderModal(stock, "SHORT")}
                  >
                    SHORT
                  </button>

                  <button
                    className="action-btn btn-cover"
                    onClick={() => openOrderModal(stock, "COVER")}
                  >
                    COVER
                  </button>

                  <button
                    className="action-btn btn-modify"
                    onClick={() => openOrderModal(stock, "MODIFY")}
                  >
                    MODIFY
                  </button>

                  <button
                    className="action-btn btn-cancel"
                    onClick={() => openOrderModal(stock, "CANCEL")}
                  >
                    CANCEL
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ORDER HISTORY */}
      <div className="stocks-card order-history-card">
        <h2>📋 Order History</h2>

        {ordersLoading ? (
          <p className="no-orders">Loading orders...</p>
        ) : ordersError ? (
          <p className="no-orders">Failed to load order history</p>
        ) : orders.length === 0 ? (
          <p className="no-orders">No orders placed yet.</p>
        ) : (
          <table className="stocks-table">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Price</th>
                <th>Capital</th>
                <th>Quantity</th>
                <th>Action Type</th>
                <th>Status</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order.symbol}</td>
                  <td>₹{order.price}</td>
                  <td>₹{Number(order.capital).toLocaleString()}</td>
                  <td>{order.quantity}</td>
                  <td>
                    <span
                      className={
                        order.action === "BUY" ? "buy-badge" : "short-badge"
                      }
                    >
                      {order.action}
                    </span>
                  </td>
                  <td>{order.status}</td>
                  <td>{new Date(order.createdAt).toLocaleString()}</td>

                  <td>
                    {order.status === "OPEN" ? (
                      <div className="history-actions">
                        {order.action === "BUY" && (
                          <button
                            className="action-btn btn-sell"
                            onClick={() => handleSell(order._id)}
                          >
                            SELL
                          </button>
                        )}

                        {order.action === "SHORT" && (
                          <button
                            className="action-btn btn-cover"
                            onClick={() => handleCover(order._id)}
                          >
                            COVER
                          </button>
                        )}

                        <button
                          className="action-btn btn-modify"
                          onClick={() => openModifyModal(order)}
                        >
                          MODIFY
                        </button>

                        <button
                          className="action-btn btn-cancel"
                          onClick={() => openCancelModal(order)}
                        >
                          CANCEL
                        </button>
                      </div>
                    ) : (
                      <span>-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <OrderConfirmationModal
          stock={selectedStock}
          action={selectedAction}
          capital={selectedStock ? getCapital(selectedStock.symbol) : 0}
          quantity={
            selectedStock
              ? getQuantity(
                  getCapital(selectedStock.symbol),
                  selectedStock.price,
                )
              : 0
          }
          isSubmitting={isSubmitting}
          onConfirm={handleConfirm}
          onClose={() => setShowModal(false)}
        />
      )}

      {/* MODIFY ORDER MODAL */}
      {showModifyModal && (
        <ModifyOrderModal
          order={selectedOrder}
          onClose={() => {
            setShowModifyModal(false);
            setSelectedOrder(null);
          }}
          onSave={handleModifySave}
          isSubmitting={isSubmitting}
        />
      )}

      {/* CANCEL ORDER MODAL */}
      {showCancelModal && (
        <CancelConfirmationModal
          order={selectedOrder}
          onConfirm={handleCancelConfirm}
          onClose={() => {
            setShowCancelModal(false);
            setSelectedOrder(null);
          }}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
};

export default Stocks;
