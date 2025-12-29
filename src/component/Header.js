import { Link, NavLink } from "react-router";
import "./Header.css";
import { FaRegSun, FaMoon } from "react-icons/fa6";
import  '../theme.css'
import {useContext } from "react";
import Data from "../context/Data.jsx";
import { useAuthState } from 'react-firebase-hooks/auth';
import {auth} from "../firebase/Config.js"
export default function Header() {
  const [user, loading, error] = useAuthState(auth);
  const {theme, changeTheme} = useContext(Data);

  return (
    <div>
      <header className="header">
        <h1>
          <Link to="/">Web Dev Roadmap</Link>
        </h1>
  <button className="theme"
  onClick={() => {
    changeTheme(theme === "light"? "dark" : "light");
  }
  }
  >
    {theme === "light"? <FaMoon /> :  <FaRegSun />}
        </button>
        <ul className="flex">
          <li className="main-list">
            <NavLink className="main-link" to="/Basics">
              Basics
            </NavLink>
          </li>
          <li className="main-list">
            <NavLink className="main-link" to="/Frameworks">
              Frameworks
            </NavLink>
          </li>
          <li className="main-list">
            <NavLink className="main-link" to="/Tips">
              Tips
            </NavLink>
          </li>
        {!user &&  <li className="main-list">
            <NavLink className="main-link" to="/Signin">
              Sign in
            </NavLink>
          </li>}
          {!user && <li className="main-list">
            <NavLink className="main-link" to="/Signup">
              Sign up
            </NavLink>
          </li>}
        </ul>
      </header>
    </div>
  );
}
