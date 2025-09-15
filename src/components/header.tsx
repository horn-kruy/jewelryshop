"use client";
import React, { useEffect, useState } from "react";

// Define an interface for your user object
interface User {
  id: number;
  name: string;
  email: string;
  password?: string; // password might be present when initially stored, but we won't display it
}

const Header: React.FC = () => {
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    // check if user is logged in (from localStorage)
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        // Parse the JSON string into a User object
        const userObject: User = JSON.parse(savedUser);
        // Set only the user's name
        setUserName(userObject.name);
      } catch (error) {
        console.error("Failed to parse user data from localStorage:", error);
        // Handle error, e.g., clear malformed user data
        localStorage.removeItem("user");
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUserName(null);
    window.location.href = "/"; // go back to home
  };

  return (
    <header
      style={{
        backgroundColor: "#fff",
        padding: "1rem 2rem",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Logo */}
      <div style={{ fontWeight: "bold", fontSize: "1.5rem", color: "#333" }}>
        JewelryShop
      </div>

      {/* Navigation */}
      <nav>
        <a href="/" style={{ margin: "0 1rem", color: "#555", textDecoration: "none" }}>
          Home
        </a>
        <a href="/shop" style={{ margin: "0 1rem", color: "#555", textDecoration: "none" }}>
          Shop
        </a>
        <a href="/about" style={{ margin: "0 1rem", color: "#555", textDecoration: "none" }}>
          About
        </a>
        <a href="/contact" style={{ margin: "0 1rem", color: "#555", textDecoration: "none" }}>
          Contact
        </a>

        {userName ? ( // Check for userName instead of user
          <>
            <span style={{ margin: "0 1rem", color: "#333", fontWeight: "bold" }}>
              Hello, {userName} {/* Display userName here */}
            </span>
            <button
              onClick={handleLogout}
              style={{
                margin: "0 1rem",
                color: "#fff",
                backgroundColor: "#ef4444",
                padding: "0.5rem 1rem",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <a
            href="/login"
            style={{
              margin: "0 1rem",
              color: "#fff",
              backgroundColor: "#f59e0b",
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Login
          </a>
        )}
      </nav>
    </header>
  );
};

export default Header;