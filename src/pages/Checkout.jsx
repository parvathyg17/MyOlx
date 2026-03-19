import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";
import { db } from "../firebase/firebase";
import { doc, writeBatch, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import "../styles/Global.css";

function Checkout() {
  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // ✅ ACTUAL CHECKOUT LOGIC
  const processCheckout = async () => {
    if (!user) return;

    if (cartItems.length === 0) {
      toast.error("No items in cart");
      return;
    }

    setLoading(true);

    try {
      // check sold items
      const checks = await Promise.all(
        cartItems.map(async (item) => {
          const snap = await getDoc(doc(db, "products", item.id));
          if (snap.exists() && snap.data().sold) return item.title;
          return null;
        })
      );

      const soldItems = checks.filter(Boolean);

      if (soldItems.length > 0) {
        toast.error(`${soldItems.join(", ")} already sold`);
        setLoading(false);
        return;
      }

      // batch update
      const batch = writeBatch(db);

      cartItems.forEach((item) => {
        batch.update(doc(db, "products", item.id), { sold: true });
      });

      await batch.commit();

      dispatch(clearCart({ clearLocalStorage: true }));

      toast.success("Purchase Successful!");
      navigate("/products");
    } catch (error) {
      console.error(error);
      toast.error("Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  // ✅ CONFIRMATION TOAST
  const handleCheckout = () => {
    toast(
      (t) => (
        <div>
          <p>Are you sure you want to checkout?</p>

          <div
            style={{
              marginTop: "10px",
              display: "flex",
              gap: "10px",
            }}
          >
            <button
              onClick={() => {
                toast.dismiss(t.id);
                processCheckout();
              }}
              style={{
                background: "green",
                color: "#fff",
                padding: "5px 10px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Yes
            </button>

            <button
              onClick={() => toast.dismiss(t.id)}
              style={{
                background: "red",
                color: "#fff",
                padding: "5px 10px",
                border: "none",
                cursor: "pointer",
              }}
            >
              No
            </button>
          </div>
        </div>
      ),
      { duration: 5000 }
    );
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      {cartItems.length === 0 ? (
        <p>No items to checkout</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="card"
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
                color: "black",
              }}
            >
              <h3>{item.title}</h3>
              <p>₹{item.price}</p>
            </div>
          ))}

          <button
            onClick={handleCheckout}
            disabled={loading}
            style={{ marginTop: "20px" }}
          >
            {loading ? "Processing..." : "Confirm Purchase"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Checkout;