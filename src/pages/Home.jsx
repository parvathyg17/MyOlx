import { Link } from "react-router-dom";
import "../styles/Global.css";

function Home() {

  const categories = [
    {
      name: "Mobiles",
      value: "mobiles",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    },
    {
      name: "Electronics",
      value: "electronics",
      image: "https://plus.unsplash.com/premium_photo-1679079456083-9f288e224e96?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZWxlY3Ryb25pY3N8ZW58MHx8MHx8fDA%3D"
    },
    {
      name: "Vehicles",
      value: "vehicles",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70"
    },
    {
      name: "Furniture",
      value: "furniture",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },
    {
      name: "Fashion",
      value: "fashion",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050"
    }
  ];

  return (

    <div className="products-container">

      <h2>Browse Categories</h2>

      <div className="products-grid">

        {categories.map((cat) => (

          <Link
            key={cat.value}
            to={`/products/${cat.value}`}
            className="card"
            style={{ textDecoration: "none", color: "black" }}
          >

            <img
              src={cat.image}
              alt={cat.name}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "5px"
              }}
            />

            <h3 style={{ marginTop: "10px", textAlign: "center" }}>
              {cat.name}
            </h3>

          </Link>

        ))}

      </div>

    </div>

  );

}

export default Home;