import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export const Header = () => {

  let cartData = useSelector(
    state => state.cart
  );

  return (

<nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container-fluid">

        <Link
          className="navbar-brand fw-bold"
          to="/"
        >
          🛒 Product Hub
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarSupportedContent"
        >

          <ul className="navbar-nav me-auto">

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/home"
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/about"
              >
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/products"
              >
                Products
              </Link>
            </li>

            {/* Cart */}

            <li className="nav-item">

              <Link
                className="nav-link fw-bold"
                to="/cart"
              >
                🛒 Cart ({cartData.length})
              </Link>

            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/"
              >
                User Form
              </Link>
            </li>



          </ul>

        </div>

      </div>

    </nav>
  );
};