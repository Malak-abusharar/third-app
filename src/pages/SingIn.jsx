import Header from "../component/Header";
import Footer from "../component/Footer";
import { Helmet } from "react-helmet-async";
import {Link} from "react-router";
export default function SingIn() {
  return (
    <div>
        <Helmet>
          <title>SignIn</title>
        </Helmet>
        <Header/>
        <main>
          <form>
            <input required placeholder="enter emial" type="email"/>
            <input required placeholder="enter password" type="password"/>
<button>Sign in</button>
<p className="account"><Link to="/Signup">Sign up</Link></p>
          </form>
        </main>
        <Footer/>
      </div>
  )
}
