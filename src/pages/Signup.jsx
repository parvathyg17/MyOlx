import { useForm } from "react-hook-form";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Global.css";
import toast from "react-hot-toast";

function Signup() {

  const { register, handleSubmit, formState:{errors}, reset } = useForm();
  const [loading,setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data)=>{

    if(data.password !== data.confirmPassword){
      toast.error("Passwords do not match");
      return;
    }

    try{

      setLoading(true);

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      const user = userCredential.user;

      await updateProfile(user,{
        displayName:data.name
      });

      toast.success("Signup Successful");

      reset();
      navigate("/login");

    }catch(error){

      console.error(error);
      toast.error(error.message);

    }finally{

      setLoading(false);

    }

  };

  return(

    <div className="signup-container">

      <h2>Create Account</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        
        <input
          placeholder="Full Name"
          {...register("name",{
            required:"Name is required",
            pattern:{
              value:/^[A-Za-z ]+$/,
              message:"Name should contain only alphabets"
            }
          })}
        />
        {errors.name && <p style={{color:"red"}}>{errors.name.message}</p>}

        
        <input
          placeholder="Email Address"
          {...register("email",{
            required:"Email is required",
            pattern:{
              value:/^\S+@\S+$/i,
              message:"Invalid email address"
            }
          })}
        />
        {errors.email && <p style={{color:"red"}}>{errors.email.message}</p>}

        <input
          type="password"
          placeholder="Password"
          {...register("password",{
            required:"Password is required",
            minLength:{
              value:6,
              message:"Password must be at least 6 characters"
            }
          })}
        />
        {errors.password && <p style={{color:"red"}}>{errors.password.message}</p>}

        
        <input
          type="password"
          placeholder="Confirm Password"
          {...register("confirmPassword",{
            required:"Confirm password is required"
          })}
        />
        {errors.confirmPassword && (
          <p style={{color:"red"}}>{errors.confirmPassword.message}</p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Creating Account..." : "Signup"}
        </button>

      </form>

    </div>

  );

}

export default Signup;