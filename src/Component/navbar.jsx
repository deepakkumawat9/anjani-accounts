import React, { useState, useRef, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";
import "./navbar.css";

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleToggle = (e) => {
    e.stopPropagation();
    setDropdownOpen(prev => !prev);
  };

  const handleLogout = () => {
    sessionStorage.clear();
    window.location.href = "/login";
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="top-navbar">
      <div className="navbar-content">
        <div className="profile-menu" ref={dropdownRef}>
          <button className="profile-icon" onClick={handleToggle}>
            <FaUserCircle size={28} />
          </button>
          {dropdownOpen && (
            <div className="dropdown-menu show">
              <ul>
                <li onClick={() => window.location.href = "/profile"}>Profile</li>
                <li onClick={handleLogout}>Log Out</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
