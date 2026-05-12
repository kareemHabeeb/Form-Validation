import "./Header.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  // console.log("cart:", cart);
  return (
    <main className="whole">
      <article className="semiwhole">
        <nav className="groccerynav">
          <span className="navspan">groccery</span>
          <Link to="/">
            <p>Home</p>
          </Link>

          <button>Store</button>
          <ul>
            <input type="text" placeholder="Search for fod items" />
            <div>Search</div>
          </ul>
          <div className="cartHolder">
            <img className="mg1" src="src/assets/Vector.png" alt="Cart" />
            <span>9</span>
          </div>
          <button className="btn">Register</button>
          <button>Login</button>
        </nav>
      </article>
    </main>
  );
};
export default Header;
{
}
