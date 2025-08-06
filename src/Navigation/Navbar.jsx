import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="div mx-20">
      <Link to="login">Login</Link>
      <Link to="register">Register</Link>
      <Link to="user">UserDetails</Link>
    </div>
  );
}

export default Navbar;
