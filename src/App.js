import React, { useState } from "react";

function App() {
  const [activePage, setActivePage] = useState("home");

  const navStyle = {
    display: "flex",
    gap: "20px",
    padding: "10px",
    background: "#333",
    color: "#fff",
  };

  const linkStyle = (page) => ({
    cursor: "pointer",
    color: activePage === page ? "yellow" : "white",
    fontWeight: activePage === page ? "bold" : "normal",
  });

  const renderContent = () => {
    switch (activePage) {
      case "home":
        return <h2 style={{ color: "green" }}>Welcome to Home</h2>;
      case "about":
        return <h2 style={{ color: "blue" }}>About Us</h2>;
      case "contact":
        return <h2 style={{ color: "red" }}>Contact Us</h2>;
      default:
        return null;
    }
  };

  return (
    <div>
      {/* Navbar */}
      <nav style={navStyle}>
        <span style={linkStyle("home")} onClick={() => setActivePage("home")}>
          Home
        </span>
        <span style={linkStyle("about")} onClick={() => setActivePage("about")}>
          About
        </span>
        <span
          style={linkStyle("contact")}
          onClick={() => setActivePage("contact")}
        >
          Contact
        </span>
      </nav>

      {/* Page Content */}
      <div style={{ padding: "20px" }}>{renderContent()}</div>
    </div>
  );
}

export default App;
