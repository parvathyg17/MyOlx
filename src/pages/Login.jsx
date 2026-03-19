import { useForm } from "react-hook-form";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";

import { useDispatch } from "react-redux";
import { login } from "../redux/authSlice";
import { setCart } from "../redux/cartSlice";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import toast from "react-hot-toast";
import "../styles/Global.css";


const firebaseErrorMap = {
  "auth/user-not-found": "No user found with this email",
  "auth/wrong-password": "Incorrect password",
  "auth/invalid-email": "Invalid email address",
  "auth/user-disabled": "This user has been disabled",

};

function Login() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

 const onSubmit = async (data) => {
  try {
    setLoading(true);

    await signInWithEmailAndPassword(auth, data.email, data.password);

    // ❌ REMOVE THESE (important)
    // dispatch(login(...))
    // dispatch(setCart(...))

    toast.success("Login Successful!");
    reset();
    navigate("/");

  } catch (error) {
    const friendlyMessage =
      firebaseErrorMap[error.code] || "Login failed";
    toast.error(friendlyMessage);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="login-container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          placeholder="Email"
          autoComplete="email"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
          })}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}

        <input
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          {...register("password", { required: "Password is required" })}
        />
        {errors.password && <p style={{ color: "red" }}>{errors.password.message}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
        <p style={{color:'blueviolet'}}>Dont have an account please<Link to='/signup'> signup</Link></p>
      </form>
    </div>
  );
}

export default Login;