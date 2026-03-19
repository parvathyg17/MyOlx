
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function PublicRoute({ children }) {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  
  if (isLoggedIn) {
    return <Navigate to="/products" replace />;
  }

  return children;
}

export default PublicRoute;