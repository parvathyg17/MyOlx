import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase/firebase";
import { login, logout } from "../redux/authSlice";
import { setCart } from "../redux/cartSlice";
import { doc, getDoc } from "firebase/firestore";

function AuthListener({ children }) {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let storageListener;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        dispatch(
          login({
            uid: user.uid,
            email: user.email,
            name: user.displayName || user.email,
          })
        );

        let savedCart = [];

        try {
          const cartDoc = await getDoc(doc(db, "carts", user.uid));

          if (cartDoc.exists()) {
            savedCart = cartDoc.data().items || [];
          } else {
            savedCart =
              JSON.parse(localStorage.getItem(`cart_${user.uid}`)) || [];
          }

          // ✅ VALIDATE PRODUCTS (parallel)
          const checks = await Promise.all(
            savedCart.map(async (item) => {
              const snap = await getDoc(doc(db, "products", item.id));
              if (snap.exists() && !snap.data().sold) return item;
              return null;
            })
          );

          savedCart = checks.filter(Boolean);

          // ✅ FIX NON-SERIALIZABLE DATA (IMPORTANT)
          savedCart = savedCart.map((item) => ({
            ...item,
            createdAt:
              typeof item.createdAt === "number"
                ? item.createdAt
                : Date.now(), // convert old Date → number
          }));
        } catch (err) {
          console.error("Cart load error:", err);

          savedCart =
            JSON.parse(localStorage.getItem(`cart_${user.uid}`)) || [];

          // ✅ ALSO FIX FALLBACK DATA
          savedCart = savedCart.map((item) => ({
            ...item,
            createdAt:
              typeof item.createdAt === "number"
                ? item.createdAt
                : Date.now(),
          }));
        }

        dispatch(setCart({ items: savedCart, userId: user.uid }));

        // ✅ STORAGE SYNC
        storageListener = (event) => {
          if (event.key === `cart_${user.uid}`) {
            const newCart = JSON.parse(event.newValue || "[]");

            const normalizedCart = newCart.map((item) => ({
              ...item,
              createdAt:
                typeof item.createdAt === "number"
                  ? item.createdAt
                  : Date.now(),
            }));

            dispatch(setCart({ items: normalizedCart, userId: user.uid }));
          }
        };

        window.addEventListener("storage", storageListener);
      } else {
        dispatch(logout());
        dispatch(setCart({ items: [], userId: null }));
      }

      setLoading(false);
    });

    return () => {
      unsubscribe();
      if (storageListener) {
        window.removeEventListener("storage", storageListener);
      }
    };
  }, [dispatch]);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        Loading...
      </div>
    );
  }

  return children;
}

export default AuthListener;