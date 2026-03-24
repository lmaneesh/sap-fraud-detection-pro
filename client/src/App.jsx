import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Alerts from "./pages/Alerts";
import AddTransaction from "./pages/AddTransaction";
import { LayoutDashboard, List, AlertCircle, PlusCircle } from "lucide-react";
import "./App.css";

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => setRefreshKey(prev => prev + 1);

  return (
    <Router>
      <div className="app-layout">
        <aside className="sidebar">
          <div className="sidebar-brand">
            <h2>SAP Fraud FI</h2>
          </div>
          <nav className="sidebar-nav">
            <Link to="/" className="nav-item">
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </Link>
            <Link to="/transactions" className="nav-item">
              <List size={20} />
              <span>Transactions</span>
            </Link>
            <Link to="/alerts" className="nav-item">
              <AlertCircle size={20} />
              <span>Fraud Alerts</span>
            </Link>
            <Link to="/add" className="nav-item">
              <PlusCircle size={20} />
              <span>Add Transaction</span>
            </Link>
          </nav>
        </aside>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions key={refreshKey} />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/add" element={<AddTransaction refresh={refresh} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
