import { Link } from "react-router";

/* We're using <Link> instead of <a> because it doesn't cause a site to "refresh" */

const Header = () => {
  return (
    <div className="top-nav">
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
    </div>
  );
};

export default Header;
