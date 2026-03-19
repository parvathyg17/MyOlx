import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { logout } from "../redux/authSlice";
import { clearCart } from "../redux/cartSlice";
import toast from "react-hot-toast";
import "../styles/Global.css";

function Nav() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector((state) => state.cart.items);

  const handleLogout = () => {
    toast(
      (t) => (
        <div>
          <p>Are you sure you want to logout?</p>
          <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
            <button
              onClick={async () => {
                try {
                  await signOut(auth);

                 
                  dispatch(clearCart());
                  dispatch(logout());

                  toast.success("Logged out successfully");
                  toast.dismiss(t.id);
                } catch (error) {
                  console.error(error);
                  toast.error("Logout failed");
                }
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
    <nav>
      <div className="nav-left">
        <div className="logo">MYOLX</div>
        {user && (
          <>
            <Link to="/">Home</Link>
            <Link to="/products">All products</Link>
            <Link to="/sell">Sell</Link>
            <Link to="/my-products">My Products</Link>
          </>
        )}
      </div>

      <div className="nav-right">
        {!user && (
          <>
            <Link to="/signup">Signup</Link>
            <Link to="/login">Login</Link>
          </>
        )}

        {user && (
          <>
            <Link to="/cart">
              Cart <span className="cart-badge">{cartItems.length}</span>
            </Link>
            <Link to="/profile">Profile</Link>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Nav;