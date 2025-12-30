import React, { useState } from "react";

const Order = ({ cart, user, setCart }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("");

  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState(""); 
  const [orderCompleted, setOrderCompleted] = useState(false); 

  // date as YYYY-MM-DD for SQL
  const getTodaySqlDate = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const showToastMessage = (title, description, type) => {
    setToastMessage(`${title}: ${description}`);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const method = {
    Visa: 1,
    Mastercard: 2,
    "American Express": 3,
  };

  const handleAddressChange = (event) => setAddress(event.target.value);

  const handlePaymentChange = (event) => {
    const cardName = event.target.value;
    setPayment(method[cardName] || ""); 
  };

  
  const handleClose = () => {
    setIsOpen(false);
  };

  const handleOpen = () => {
    if (cart.length === 0) {
      showToastMessage("Your cart is empty.", "Add at least one item before placing an order.", "warning");
      return;
    }
    setOrderCompleted(false);
    setIsOpen(true);
  };

  const handleTransaction = async () => {
    // safety double-checks
    if (cart.length === 0) {
      showToastMessage("Cannot place order.", "Your cart is empty.", "error");
      return;
    }

    if (!payment) {
      showToastMessage("Select a card type.", "Please choose Visa, Mastercard, or American Express.", "warning");
      return;
    }

    if (!address.trim()) {
      showToastMessage("Enter a shipping address.", "", "warning");
      return;
    }

    const orderId = Math.floor(Math.random() * 10000) + 1;

    try {
      // create order
      const orderRes = await fetch(
        "https://tasteful-soda-production.up.railway.app/api/orders",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: orderId,
            userId: user.id,
            date: getTodaySqlDate(),
            methodOfPayment: payment, // 1/2/3
            shippingAddress: address,
            billingAddress: "temp",
          }),
        }
      );

      if (!orderRes.ok) throw new Error("Failed to create order");

      // record each product bought
      await Promise.all(
        cart.map((product) =>
          fetch(
            "https://tasteful-soda-production.up.railway.app/api/boughts",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orderId: orderId,
                productId: product.id,
              }),
            }
          ).then((res) => {
            if (!res.ok) throw new Error("Failed to record purchase");
          })
        )
      );

      showToastMessage("Transaction complete.", "Thank you for your purchase!", "success");

      setCart([]);
      setAddress("");
      setPayment("");
      setOrderCompleted(true);
      handleClose();
    } catch (error) {
      console.error("Error creating order:", error);
      showToastMessage("Order failed.", "Something went wrong while processing your order.", "error");
    }
  };

  return (
    <>
      <button
        className={`btn ${orderCompleted ? "btn-outline" : "btn-primary"}`}
        onClick={handleOpen}
        disabled={orderCompleted || cart.length === 0}
        style={{
          backgroundColor: orderCompleted ? "transparent" : "#319795",
          color: orderCompleted ? "#319795" : "white",
          border: orderCompleted ? "1px solid #319795" : "none",
          padding: "8px 16px",
          borderRadius: "4px",
          cursor: orderCompleted || cart.length === 0 ? "not-allowed" : "pointer",
          opacity: orderCompleted || cart.length === 0 ? 0.6 : 1
        }}
      >
        {orderCompleted ? "Order Completed" : "Finish Transaction"}
      </button>

      {isOpen && (
        <div className="modal-overlay" style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="modal-content" style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            maxWidth: '500px',
            width: '90%',
            position: 'relative'
          }}>
            <button
              onClick={handleClose}
              style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: 'none',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer'
              }}
            >
              ×
            </button>
            
            <h2 style={{ marginTop: '0' }}>Complete Order</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <input
                  type="text"
                  value={address}
                  onChange={handleAddressChange}
                  placeholder="Shipping Address"
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ccc',
                    borderRadius: '4px'
                  }}
                />
              </div>
              
              <div>
                <select
                  value={payment ? Object.keys(method).find(key => method[key] === payment) : ""}
                  onChange={handlePaymentChange}
                  style={{
                    width: '45%',
                    padding: '8px',
                    border: '1px solid #ccc',
                    borderRadius: '4px'
                  }}
                >
                  <option value="">Select card type</option>
                  <option value="Visa">Visa</option>
                  <option value="Mastercard">Mastercard</option>
                  <option value="American Express">American Express</option>
                </select>
              </div>
            </div>
            
            <div style={{ marginTop: '20px', textAlign: 'right' }}>
              <button
                onClick={handleTransaction}
                style={{
                  backgroundColor: '#319795',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Complete
              </button>
            </div>
          </div>
        </div>
      )}

      {showToast && (
        <div className="toast" style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          padding: '12px 20px',
          borderRadius: '4px',
          color: 'white',
          zIndex: 2000,
          backgroundColor: 
            toastType === 'success' ? '#48bb78' :
            toastType === 'error' ? '#f56565' :
            toastType === 'warning' ? '#ed8936' : '#4299e1'
        }}>
          {toastMessage}
        </div>
      )}
    </>
  );
};

export default Order;
