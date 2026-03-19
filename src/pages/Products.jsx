import { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import "../styles/Global.css";

function Products() {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const handleAddToCart = (product) => {
    if (product.sold) {
      toast.error("Product already sold");
      return;
    }

    const exists = cartItems.find((item) => item.id === product.id);

    if (exists) {
      toast.error("Product already in cart");
      return;
    }

    dispatch(
      addToCart({
        ...product,
        createdAt: Date.now(), // ✅ FIXED
      })
    );

    toast.success("Added to cart");
  };

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const productList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProducts(productList);
    });

    return () => unsubscribe();
  }, []);

  const filteredProducts = products.filter((product) => {
    if (product.sold) return false;
    if (category && product.category !== category) return false;
    if (!product.title.toLowerCase().includes(searchTerm.toLowerCase()))
      return false;
    return true;
  });

  return (
    <div className="products-container">
      <h2>Products</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        className="search-bar"
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="products-grid">
        {filteredProducts.length === 0 && <p>No products found</p>}

        {filteredProducts.map((product) => (
          <div key={product.id} className="card">
            <Link
              to={`/product/${product.id}`}
              style={{ textDecoration: "none", color: "black" }}
            >
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p>Category: {product.category}</p>
              <p>Price: ₹{product.price}</p>
              <p>{product.description}</p>
            </Link>

            <button onClick={() => handleAddToCart(product)}>
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;