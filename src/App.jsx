import React from "react";

function App() {

  const handlePayment = () => {
    const upiId = "8309289125@ybl";   // 🔁 Replace with your UPI ID
    const name = "Test Receiver";
    const amount = "10";
    const note = "Test Payment";

    const upiUrl = `upi://pay?pa=${upiId}&pn=${name}&am=${amount}&cu=INR&tn=${note}`;

    window.location.href = upiUrl;
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      margin: 0
    }}>
      <button
        onClick={handlePayment}
        style={{
          padding: "20px 40px",
          fontSize: "20px",
          cursor: "pointer",
          borderRadius: "8px"
        }}
      >
        Pay ₹10
      </button>
    </div>
  );
}

export default App;