import React, { useState } from "react";
import { SidebarData } from "./sidebarData";
import "../Component/sidebar.css";
import { FiMenu } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();
  const currentPath = window.location.pathname;

  return (
    <>
      {/* <button className="menu-button" onClick={() => setIsOpen(!isOpen)}>
        <FiMenu size={24} />
      </button> */}
      <div className={`Sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-logo">
          <h1 className="logo-A">A</h1>
          <span className="logo-CNT">CNT.NG</span>
        </div>
        <ul className="SidebarList">
          {SidebarData.map((val, key) => (
            <li
              key={key}
              className={`row ${currentPath === val.link ? "active" : ""}`}
              onClick={() => navigate(val.link)}
            >
              <div id="icon">{val.icon}</div>
              <div id="title">{val.title}</div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
export default Sidebar;
