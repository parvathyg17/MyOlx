import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import "../styles/Global.css";

function Cart() {

  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);

  const dispatch = useDispatch();


  useEffect(() => {

    if (user) {
      localStorage.setItem(
        `cart_${user.uid}`,
        JSON.stringify(cartItems)
      );
    }

  }, [cartItems, user]);

  return (
    <div className="cart-container">

      <h2>Cart</h2>

      {cartItems.length === 0 && <p>Cart is empty</p>}

      {cartItems.map((item) => (
        <div
          key={item.id}
          className="card"
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            display: "flex",
            gap: "15px",
            alignItems: "center"
          }}
        >

          <img
            src={item.image}
            alt={item.title}
            style={{
              width: "100px",
              height: "100px",
              objectFit: "cover",
              borderRadius: "5px"
            }}
          />

          <div>
            <h3 style={{color:'black'}}>{item.title}</h3>
            <p>₹{item.price}</p>

            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              style={{ marginTop: "5px" }}
            >
              Remove
            </button>

          </div>
        </div>
      ))}

      {cartItems.length > 0 && (
        <Link to="/checkout">
          <button style={{ marginTop: "20px" }}>
            Go To Checkout
          </button>
        </Link>
      )}

    </div>
  );
}

export default Cart;