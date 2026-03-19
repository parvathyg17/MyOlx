import { useSelector,  } from "react-redux";
// import { signOut } from "firebase/auth";
// import { auth } from "../firebase/firebase";

import "../styles/Global.css"

function Profile() {
  const user = useSelector((state) => state.auth.user);
  // const dispatch = useDispatch();


  return (
    <div className="profile-container">
      <h2>Profile</h2>
      {user ? (
        <div>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          
        </div>
      ) : (
        <p>No user logged in</p>
      )}
    </div>
  );
}

export default Profile;