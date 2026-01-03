import Header from "../component/Header";
import Footer from "../component/Footer";
import { Helmet } from "react-helmet-async";
import {Link} from "react-router";
import {auth} from "../firebase/Config"
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router";
export default function SignUp() {
    let navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div>
      <Helmet>
        <title>SignUp</title>
      </Helmet>
      <Header/>
    <main>
          <form>
            <p>Create a new account</p>
            <input onChange={(eo) => {
              setEmail(eo.target.value)
              // console.log(eo.target)
              // console.log(eo.target.value)
            }} 
            required placeholder="enter emial" type="email"/>
            <input onChange={(eo) => {
              setPassword(eo.target.value)
            }}
            required placeholder="enter password" type="password"/>
<button onClick={(eo) => {
eo.preventDefault()
  createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    navigate("/");
    console.log("success")
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log("error")
    console.log(errorCode)
    console.log(errorMessage)
  });
}
}
>Sign up</button>
<p className="account"><Link to="/Signin">Sign in</Link></p>
          </form>
        </main>
      <Footer/>
    </div>
  )
}


