import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Users from "./components/Users";
import Transactions from "./components/Transactions";
import Login from "./components/Login";
import Modal from "./components/Modal";
import ToastProvider from "./components/ToastProvider";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [tab, setTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const [transactions] = useState([
    {
      id: "TXN001",
      type: "Credit",
      detail: "Payment Received",
      status: "Success",
      amount: "500",
      date: "2025-08-01",
      name: "John"
    },
    {
      id: "TXN002",
      type: "Debit",
      detail: "Bill Payment",
      status: "Success",
      amount: "200",
      date: "2025-08-05",
      name: "Jane"
    },
    {
      id: "TXN003",
      type: "Credit",
      detail: "Refund",
      status: "Pending",
      amount: "300",
      date: "2025-08-10",
      name: "Alice"
    }
  ]);

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <div className="app-container">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        tab={tab}
        setTab={setTab}
        onLogout={() => setShowLogoutConfirm(true)}
      />
      <div className="content">
        {tab === "dashboard" && <Dashboard transactions={transactions} />}
        {tab === "users" && <Users />}
        {tab === "transactions" && <Transactions />}
      </div>

      {showLogoutConfirm && (
        <Modal
          title="Confirm Logout"
          onClose={() => setShowLogoutConfirm(false)}
        >
          <p>Are you sure you want to logout?</p>
          <div className="modal-buttons">
            <button onClick={() => setLoggedIn(false)}>Yes</button>
            <button onClick={() => setShowLogoutConfirm(false)}>No</button>
          </div>
        </Modal>
      )}

      {/* Toasts */}
      <ToastProvider />
    </div>
  );
}
