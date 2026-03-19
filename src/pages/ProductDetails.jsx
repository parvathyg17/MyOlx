import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { db } from "../firebase/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import "../styles/Global.css";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {

          setProduct({
            id: docSnap.id,
            ...docSnap.data()
          });

        }

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    };

    fetchProduct();

  }, [id]);

  const handleAddToCart = () => {
  if (product.sold) {
    alert("This product is already sold");
    return;
  }

  const exists = cartItems.find((item) => item.id === product.id);

  if (exists) {
    alert("Product already in cart");
    return;
  }

  dispatch(
    addToCart({
      ...product,
      createdAt: Date.now(), // ✅ FIXED
    })
  );

  alert("Added to cart");
};
  if (loading) return <p style={{textAlign:"center"}}>Loading product...</p>;

  if (!product) return <p style={{textAlign:"center"}}>Product not found</p>;

  return (

    <div className="product-details-container">

      <div className="product-details-grid">

        
        <div className="product-details-image">

          <img
            src={product.image}
            alt={product.title}
          />

        </div>

        
        <div className="product-details-info">

          <h2>{product.title}</h2>

          <p className="product-details-price">
            ₹{product.price}
          </p>

          <p>
            <strong>Category:</strong> {product.category}
          </p>

          <p>
            <strong>Description:</strong>
          </p>

          <p>
            {product.description}
          </p>

          <hr />

          <h3>Seller Information</h3>

          <p>
            <strong>Seller:</strong> {product.sellerName}
            
          </p>

          <div className="product-details-buttons">

            <button onClick={handleAddToCart}>
              Add To Cart
            </button>

            <Link to="/products">
              <button>
                Back
              </button>
            </Link>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ProductDetails;