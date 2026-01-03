import Header from "../component/Header";
import Footer from "../component/Footer";
import Content from "../component/Content";
import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuthState } from 'react-firebase-hooks/auth';
import {auth} from "../firebase/Config.js"
export default function Basics() {
    const [user, loading, error] = useAuthState(auth);
   let navigate = useNavigate();
  useEffect(() => {
    if(!user){
 navigate("/")
    }
  }
  )
  return (
    <div>
      <Helmet>
        <title>Basic Pges</title>
        <meta name="description" content="Basic Pges" />
      </Helmet>
      <Header />
      {/* <Content data="Basic" /> */}
      <main>
        <div className="basic-page">
        <p>welcome {user.displayName} <span>🧡</span></p>
        <p>Email: {user.email}</p>
        <p>Last sign in: {user.metadata.lastSignInTime}</p>
        <p>Account created: {user.metadata.creationTime}</p>
        <button className="delete">Delete account</button>
        </div>
        </main>
      <Footer />
    </div>
  );
}
