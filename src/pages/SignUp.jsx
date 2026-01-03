import Header from "../component/Header";
import Footer from "../component/Footer";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router";
import { auth } from "../firebase/Config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router";
import { updateProfile } from "firebase/auth";

export default function SignUp() {
  let navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");
  return (
    <div>
      <Helmet>
        <title>SignUp</title>
      </Helmet>
      <Header />
      <main>
        <form>
          <p>Create a new account</p>
          <input
            onChange={(eo) => {
              setUserName(eo.target.value);
            }}
            required
            placeholder="enter your name"
            type="text"
          />
          <input
            onChange={(eo) => {
              setEmail(eo.target.value);
              // console.log(eo.target)
              // console.log(eo.target.value)
            }}
            required
            placeholder="enter emial"
            type="email"
          />
          <input
            onChange={(eo) => {
              setPassword(eo.target.value);
            }}
            required
            placeholder="enter password"
            type="password"
          />
          <button
            onClick={(eo) => {
              eo.preventDefault();
              createUserWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                  // Signed up
                  const user = userCredential.user;
                  updateProfile(auth.currentUser, {
  displayName: userName, photoURL: "https://example.com/jane-q-user/profile.jpg"
}).then(() => {
  // Profile updated!
console.log("update done")
}).catch((error) => {
  // An error occurred
console.log("update fail")

});
                  navigate("/");
                  console.log("success");
                })
                .catch((error) => {
                  const errorCode = error.code;
                  const errorMessage = error.message;
                  console.log("error");
                  console.log(errorCode);
                  console.log(errorMessage);
                });
            }}
          >
            Sign up
          </button>
          <p className="account">
            <Link to="/Signin">Sign in</Link>
          </p>
        </form>
      </main>
      <Footer />
    </div>
  );
}
