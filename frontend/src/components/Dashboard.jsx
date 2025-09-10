import React from "react";
import {Outlet,Link,useLocation} from "react-router-dom";
import photo from "./image.webp";

function Dashboard(){
  const location=useLocation();
  const show=location.pathname.startsWith("/delete");

  return(
    <div className="dashboard">
      <header className="header">
        <div className="header-left"><h1 className="logo">RS-TECH</h1></div>
        <div className="header-right">
          <button className="icon-btn"><span className="settings-icon">⚙️</span></button>
          <button className="icon-btn"><span className="notification-icon">🔔</span></button>
          <div className="user-profile"><img src={photo} alt="User Profile" className="user-avatar-img"/><span className="user-name">User</span></div>
        </div>
      </header>

      <div className="main-content">
        <aside className="sidebar">
          <nav className="nav-menu">
            <Link to="/dashboard" className={`nav-item ${location.pathname==="/dashboard"?"active":""}`}><span className="nav-icon">📊</span>Dashboard</Link>
            <Link to="/" className={`nav-item ${location.pathname==="/"||location.pathname.startsWith("/add")||location.pathname.startsWith("/view")||location.pathname.startsWith("/edit")||location.pathname.startsWith("/delete")?"active":""}`}><span className="nav-icon">👥</span>Employee</Link>
            <Link to="/calendar" className={`nav-item ${location.pathname==="/calendar"?"active":""}`}><span className="nav-icon">📅</span>Calendar</Link>
            <Link to="/messages" className={`nav-item ${location.pathname==="/messages"?"active":""}`}><span className="nav-icon">💬</span>Messages</Link>
          </nav>
        </aside>
        <main className={`content ${show?"content-overlay":""}`}><Outlet/></main>
      </div>
    </div>
  );
}

export default Dashboard;
