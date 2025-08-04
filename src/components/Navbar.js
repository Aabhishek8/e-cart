import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import AppContext from "../context/AppContext";
import Dropdown from "./Dropdown";

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { setFilteredData, products, logout, isAuthenticated, cart } = useContext(AppContext);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setFilteredData(
      products.filter((data) =>
        data.title.toLowerCase().includes(value.toLowerCase())
      )
    );
  };

  const submitHandler = (e) => {
    e.preventDefault();
    navigate(`/product/search/${searchTerm}`);
    setSearchTerm("");
  };

  const filterByCategory = (category) => {
    setFilteredData(products.filter((data) => data.category.toLowerCase() === category.toLowerCase()));
  };

  const filterByPrice = (price) => {
    setFilteredData(products.filter((data) => data.price >= price));
  };

  return (
    <div className="nav sticky-top">
      <div className="nav_bar">
        <Link to={"/"} className="left" style={{ textDecoration:"none", color: "white" }}>
          <h3>MERN E-Commerce</h3>
        </Link>
        <form className="search_bar" onSubmit={submitHandler}>
          <span className="material-symbols-outlined">search</span>
          <input
            value={searchTerm}
            onChange={handleSearchChange}
            type="text"
            placeholder="Search Products..."
          />
        </form>
        <div className="right">
          {isAuthenticated ? (
            <>
              <Link to={"/cart"} className="btn btn-primary position-relative mx-3">
                <span className="material-symbols-outlined">shopping_cart</span>
                {cart?.items?.length > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {cart?.items?.length}
                    <span className="visually-hidden">unread messages</span>
                  </span>
                )}
              </Link>
              <Link to={"/profile"} className="btn btn-info mx-3">Profile</Link>
              <button className="btn btn-danger mx-3" onClick={() => { logout(); navigate("/"); }}>Logout</button>
            </>
          ) : (
            <>
              <Link to={"/login"} className="btn btn-secondary mx-3">Login</Link>
              <Link to={"/register"} className="btn btn-info mx-3">Register</Link>
            </>
          )}
        </div>
      </div>

      {location.pathname === "/" && (
        <div className="sub_bar">
          <Dropdown buttonLabel="Filters">
            <div className="dropdown-item" onClick={() => setFilteredData(products)}>No Filter</div>
            <div className="dropdown-item" onClick={() => filterByCategory("mobile")}>Mobiles</div>
            <div className="dropdown-item" onClick={() => filterByCategory("laptops")}>Laptops</div>
            <div className="dropdown-item" onClick={() => filterByCategory("cameras")}>Cameras</div>
            <div className="dropdown-item" onClick={() => filterByCategory("headphones")}>Headphones</div>
            <div className="dropdown-divider"></div>
            <h6 className="dropdown-header">Price Range</h6>
            <div className="dropdown-item" onClick={() => filterByPrice(15999)}>Above ₹15999</div>
            <div className="dropdown-item" onClick={() => filterByPrice(25999)}>Above ₹25999</div>
            <div className="dropdown-item" onClick={() => filterByPrice(49999)}>Above ₹49999</div>
            <div className="dropdown-item" onClick={() => filterByPrice(69999)}>Above ₹69999</div>
            <div className="dropdown-item" onClick={() => filterByPrice(89999)}>Above ₹89999</div>
          </Dropdown>
        </div>
      )}
    </div>
  );
};

export default Navbar;
