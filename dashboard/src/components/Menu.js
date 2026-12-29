import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Menu = () => {

  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setisProfileDropdownOpen] = useState(false);

  // Logout  state
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };

  const handleProfileClick = () => {
    setisProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  const handleLogout = async () => {
    try {

      await axios.post(
        "https://trade-axis-backend.vercel.app/logout",
        {},
        { withCredentials: true }
      );

      window.location.replace("https://trade-axis-frontend-omega.vercel.app/login");

    } catch (error) {
      console.log(error);
      alert("Logout failed. Please try again.");
    }
  };

  return (
    <div className="menu-container">

      <img
        src="logo.png"
        alt="TradeAxis Logo"
        style={{ width: "50px" }}
      />

      <div className="menus">
        <ul>
          <li>
            <Link to="/" style={{ textDecoration: "none" }} onClick={() => handleMenuClick(0)}>
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>Dashboard</p>
            </Link>
          </li>

          <li>
            <Link to="/orders" style={{ textDecoration: "none" }} onClick={() => handleMenuClick(1)}>
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>Orders</p>
            </Link>
          </li>

          <li>
            <Link to="/holdings" style={{ textDecoration: "none" }} onClick={() => handleMenuClick(2)}>
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>Holdings</p>
            </Link>
          </li>

          <li>
            <Link to="/positions" style={{ textDecoration: "none" }} onClick={() => handleMenuClick(3)}>
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>Positions</p>
            </Link>
          </li>

          <li>
            <Link to="/funds" style={{ textDecoration: "none" }} onClick={() => handleMenuClick(4)}>
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>Funds</p>
            </Link>
          </li>

          <li>
            <Link to="/apps" style={{ textDecoration: "none" }} onClick={() => handleMenuClick(5)}>
              <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>Apps</p>
            </Link>
          </li>
        </ul>

        <hr />

        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>

        {isProfileDropdownOpen && (
          <div className="profile-dropdown">
            <button onClick={() => {
              setShowLogoutModal(true);
              setisProfileDropdownOpen(false);
            }}>
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Logout Confirmation  */}

      {showLogoutModal && (
        <div className="logout-overlay">

          <div className="logout-card"
               role="dialog"
               aria-modal="true"
               aria-labelledby="logout-title">

            <h2 id="logout-title">Confirm logout</h2>

            <p>
              Are you sure you want to log out
              of your trading account?
            </p>

            <div className="logout-actions">

              <button
                className="cancel-btn"
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>

              <button
                className="confirm-logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Menu;