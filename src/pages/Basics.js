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
      <main><p>wlcome {user.displayName} <span>🧡</span></p></main>
      <Footer />
    </div>
  );
}
