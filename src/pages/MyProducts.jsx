import { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import { collection, query, where, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import "../styles/Global.css";

function MyProducts() {

  const user = useSelector((state)=>state.auth.user);

  const [products,setProducts] = useState([]);
  const [loading,setLoading] = useState(true);
  // const [searchTerm,setSearchTerm]=useState('')
  
  // const filterProducts=products.filter((product)=>product.title.toLowerCase().includes(searchTerm.toLowerCase()))
  

  useEffect(()=>{

    const fetchProducts = async ()=>{

      try{

        const q = query(
          collection(db,"products"),
          where("sellerId","==",user.uid)
        );

        const querySnapshot = await getDocs(q);

        const list = [];

        querySnapshot.forEach((doc)=>{
          list.push({
            id:doc.id,
            ...doc.data()
          });
        });

        setProducts(list);

      }catch(error){
        console.error(error);
      }finally{
        setLoading(false);
      }

    };

    if(user){
      fetchProducts();
    }

  },[user]);

 
  const markSold = async (id)=>{

    try{

      await updateDoc(doc(db,"products",id),{
        sold:true
      });

      setProducts((prev)=>
        prev.map((item)=>
          item.id === id ? {...item,sold:true} : item
        )
      );

      toast.success("Marked as Sold");

    }catch(error){
      toast.error("Error updating status");
    }

  };

 
  const deleteProduct = async (id)=>{

    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if(!confirmDelete) return;

    try{

      await deleteDoc(doc(db,"products",id));

      setProducts((prev)=>
        prev.filter((item)=> item.id !== id)
      );

      toast.success("Product deleted");

    }catch(error){
      toast.error("Error deleting product");
    }

  };

  if(loading){
    return <h2>Loading...</h2>;
  }

  return(

    <div className="myproducts-container">
      
      {/* <input type="text" value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}></input> */}

      <h2>My Products</h2>

      {products.length === 0 && <p>No products listed</p>}

      <div className="product-grid">

        {products.map((product)=>(

          <div className="product-card" key={product.id} style={{color:'black'}}>

            <img src={product.image} alt={product.title} />

            <h3>{product.title}</h3>

            <p>₹{product.price}</p>

            <p>
              Status :
              <strong style={{color:product.sold ? "red" : "green"}}>
                {product.sold ? " Sold" : " Available"}
              </strong>
            </p>

            <div className="product-actions">

              {!product.sold && (
                <>
                  <button onClick={()=>markSold(product.id)}>
                    Mark Sold
                  </button>

                  <Link to={`/edit/${product.id}`}>
                    <button>Edit</button>
                  </Link>
                </>
              )}

              <button onClick={()=>deleteProduct(product.id)}>
                Delete
              </button>

              

            </div>
              
          </div>

        ))}
      
      </div>
      

    </div>

  );

}

export default MyProducts;