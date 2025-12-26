import { NavLink } from "react-router-dom";

export default function Navbar({ cartCount }) {
  return (
    <nav>
      <h2 style={{ color: "white" }}>ShopSmart</h2>

      <div>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/users">Users</NavLink>

        <span className="cart-badge">
          🛒 {cartCount}
        </span>
      </div>
    </nav>
  );
}