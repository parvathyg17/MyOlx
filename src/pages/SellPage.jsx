import { useForm } from "react-hook-form";
import { db } from "../firebase/firebase";
import { collection, addDoc } from "firebase/firestore";
import { useSelector } from "react-redux";
import { useState } from "react";
import toast from "react-hot-toast";
import "../styles/Global.css";

function SellPage() {

  const { register, handleSubmit, reset, formState:{errors} } = useForm();
  const user = useSelector((state)=>state.auth.user);

  const [loading,setLoading] = useState(false);

  const onSubmit = async (data) => {

    try{

      setLoading(true);

      await addDoc(collection(db,"products"),{

        title:data.title,
        category:data.category,
        price:Number(data.price),
        description:data.description,
        image:data.image,

        sellerId:user.uid,
        sellerName:user.name,

        createdAt:new Date(),
        sold:false

      });

      toast.success("Product Listed Successfully");

      reset();

    }catch(error){

      console.error(error);
      toast.error("Error adding product");

    }finally{

      setLoading(false);

    }

  };

  return(

    <div className="sellpage-container">

      <h2>Sell Product</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

       
        <input
          placeholder="Product Title"
          {...register("title",{
            required:"Title required",
            
          })}
        />
        {errors.title && <p style={{color:"red"}}>{errors.title.message}</p>}

       
        <select
          {...register("category",{required:"Category required"})}
        >
          <option value="">Select Category</option>
          <option value="mobiles">Mobiles</option>
          <option value="electronics">Electronics</option>
          <option value="vehicles">Vehicles</option>
          <option value="furniture">Furniture</option>
          <option value="fashion">Fashion</option>
        </select>
        {errors.category && <p style={{color:"red"}}>{errors.category.message}</p>}

        
        <input
          type="number"
          placeholder="Price"
          min="1"
          onKeyDown={(e)=>{
            if(e.key === "-" || e.key === "+" || e.key === "e"){
              e.preventDefault();
            }
          }}
          {...register("price",{
            required:"Price required",
            min:{
              value:1,
              message:"Price must be greater than 0"
            },
            valueAsNumber:true
          })}
        />
        {errors.price && <p style={{color:"red"}}>{errors.price.message}</p>}

        
        <textarea
          placeholder="Description"
          {...register("description",{
            required:"Description required",
            minLength:{
              value:10,
              message:"Description must be at least 10 characters"
            }
          })}
        />
        {errors.description && <p style={{color:"red"}}>{errors.description.message}</p>}

       
        <input
          placeholder="Image URL"
          {...register("image",{
            required:"Image required"
          })}
        />
        {errors.image && <p style={{color:"red"}}>{errors.image.message}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Posting..." : "Post Product"}
        </button>

      </form>

    </div>

  );

}

export default SellPage;