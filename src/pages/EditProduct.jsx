import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../firebase/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import "../styles/Global.css";

function EditProduct() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [product,setProduct] = useState({
    title:"",
    price:"",
    description:"",
    image:""
  });

  const [loading,setLoading] = useState(false);

  useEffect(()=>{

    const fetchProduct = async ()=>{

      const docRef = doc(db,"products",id);
      const docSnap = await getDoc(docRef);

      if(docSnap.exists()){
        setProduct(docSnap.data());
      }

    };

    fetchProduct();

  },[id]);

  const handleChange = (e)=>{

    setProduct({
      ...product,
      [e.target.name]:e.target.value
    });

  };

  const handleUpdate = async (e)=>{

    e.preventDefault();

    try{

      setLoading(true);

      await updateDoc(doc(db,"products",id),{
        title:product.title,
        price:Number(product.price),
        description:product.description,
        image:product.image
      });

      toast.success("Product Updated");

      navigate("/my-products");

    }catch(error){

      toast.error("Error updating product");

    }finally{

      setLoading(false);

    }

  };

  return(

    <div className="sellpage-container">

      <h2>Edit Product</h2>

      <form onSubmit={handleUpdate}>

        <input
          name="title"
          value={product.title}
          onChange={handleChange}
          placeholder="Title"
        />

        <input
          name="price"
          type="number"
          value={product.price}
          onChange={handleChange}
          placeholder="Price"
        />

        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
          placeholder="Description"
        />

        <input
          name="image"
          value={product.image}
          onChange={handleChange}
          placeholder="Image URL"
        />

        <button type="submit">
          {loading ? "Updating..." : "Update Product"}
        </button>

      </form>

    </div>

  );

}

export default EditProduct;