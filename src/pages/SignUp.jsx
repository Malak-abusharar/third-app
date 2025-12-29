import Header from "../component/Header";
import Footer from "../component/Footer";
import { Helmet } from "react-helmet-async";
import {Link} from "react-router";
export default function SignUp() {
  return (
    <div>
      <Helmet>
        <title>SignUp</title>
      </Helmet>
      <Header/>
    <main>
          <form>
            <p>Create a new account</p>
            <input required placeholder="enter emial" type="email"/>
            <input required placeholder="enter password" type="password"/>
<button>Sign up</button>
<p className="account"><Link to="/Signin">Sign in</Link></p>
          </form>
        </main>
      <Footer/>
    </div>
  )
}


