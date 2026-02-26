import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaThLarge,
  FaUsers,
  FaMoneyBill,
  FaBox,
  FaWallet,
  FaChevronDown,
  FaChevronUp,
  FaUser,
  FaCalendarCheck,
  FaFileAlt,
} from "react-icons/fa";
import "../../../assets/styles/sidebar/sidebar.css";

const Sidebar = ({ role = "ADMIN" }) => {
  const location = useLocation();

  const [showEmployeeMenu, setShowEmployeeMenu] = useState(
    location.pathname.includes("/employee") ||
    location.pathname.includes("/employees")
  );

  const isActive = (path) => location.pathname === path;
  const isEmployeeActive =
    location.pathname.includes("/employee") ||
    location.pathname.includes("/employees");

  return (
    <div className="sidebar">
      {/* Logo */}
      <div className="sidebar-header">Crest Climbers</div>

      <div className="sidebar-menu">

        {/* ================= ADMIN / HR ================= */}
        {role !== "EMPLOYEE" && (
          <>
            {/* Dashboard */}
            <Link
              to="/dashboard"
              className={`sidebar-item ${isActive("/dashboard") ? "active" : ""}`}
            >
              <FaThLarge className="icon" />
              <span>Dashboard</span>
            </Link>

            {/* Employee Dropdown */}
            <div
              className={`sidebar-item ${isEmployeeActive ? "active" : ""}`}
              onClick={() => setShowEmployeeMenu(!showEmployeeMenu)}
            >
              <FaUsers className="icon" />
              <span>Employee</span>
              <span className="dropdown-icon">
                {showEmployeeMenu ? <FaChevronUp /> : <FaChevronDown />}
              </span>
            </div>

            <div className={`submenu sidebar-submenu ${showEmployeeMenu ? "open" : ""}`}>
              <Link to="/employees" className="sidebar-subitem">
                Employee Directory
              </Link>
              <Link to="/onboarding" className="sidebar-subitem">
                Onboarding Form
              </Link>
              <Link to="/attendance" className="sidebar-subitem">
                Attendance
              </Link>
              <Link to="/leave" className="sidebar-subitem">
                Leave Management
              </Link>
              <Link to="/exit" className="sidebar-subitem">
                Exit Formality
              </Link>
            </div>

            <Link to="/payrolll" className="sidebar-item">
              <FaMoneyBill className="icon" />
              <span>Payroll</span>
            </Link>

            <Link to="/assets" className="sidebar-item">
              <FaBox className="icon" />
              <span>Asset Management</span>
            </Link>

            <Link to="/expense" className="sidebar-item">
              <FaWallet className="icon" />
              <span>Expense & Finance</span>
            </Link>
          </>
        )}

        {/* ================= EMPLOYEE ================= */}
        {role === "EMPLOYEE" && (
          <>
            <Link
              to="/employee/dashboard"
              className={`sidebar-item ${
                isActive("/employee/dashboard") ? "active" : ""
              }`}
            >
              <FaThLarge className="icon" />
              <span>Dashboard</span>
            </Link>

            <Link
              to="/employee/profile"
              className={`sidebar-item ${
                isActive("/employee/profile") ? "active" : ""
              }`}
            >
              <FaUser className="icon" />
              <span>My Profile</span>
            </Link>

            <Link
              to="/employee/attendance"
              className="sidebar-item"
            >
              <FaCalendarCheck className="icon" />
              <span>Attendance</span>
            </Link>

            <Link
              to="/employee/leave"
              className="sidebar-item"
            >
              <FaFileAlt className="icon" />
              <span>Leave</span>
            </Link>

            <Link
              to="/employee/payroll"
              className="sidebar-item"
            >
              <FaMoneyBill className="icon" />
              <span>Payroll</span>
            </Link>

            <Link
              to="/employee/expenses"
              className="sidebar-item"
            >
              <FaWallet className="icon" />
              <span>Expenses</span>
            </Link>
          </>
        )}

      </div>
    </div>
  );
};

export default Sidebar;
