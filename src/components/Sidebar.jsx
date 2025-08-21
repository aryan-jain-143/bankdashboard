import React from "react";
import { FaHome, FaUsers, FaExchangeAlt, FaSignOutAlt, FaBars } from "react-icons/fa";

export default function Sidebar({ sidebarOpen, setSidebarOpen, tab, setTab, onLogout }) {
  return (
    <div className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
      <div className="sidebar-header" onClick={() => setSidebarOpen(!sidebarOpen)}>
        {sidebarOpen ? "MyApp" : <FaBars />}
      </div>
      <button className={`menu-button ${tab === "dashboard" ? "active" : ""}`} onClick={() => setTab("dashboard")}>
        <FaHome /> {sidebarOpen && <span>Dashboard</span>}
      </button>
      <button className={`menu-button ${tab === "users" ? "active" : ""}`} onClick={() => setTab("users")}>
        <FaUsers /> {sidebarOpen && <span>Users</span>}
      </button>
      <button className={`menu-button ${tab === "transactions" ? "active" : ""}`} onClick={() => setTab("transactions")}>
        <FaExchangeAlt /> {sidebarOpen && <span>Transactions</span>}
      </button>
      <button className="menu-button" onClick={onLogout}>
        <FaSignOutAlt /> {sidebarOpen && <span>Logout</span>}
      </button>
    </div>
  );
}
