// src/AppShell.tsx

import { PropertiesPage } from "./experiments/PropertiesPage";

export function AppShell() {
  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "sans-serif" }}>
      
      {/* Left Sidebar */}
      <aside
        style={{
          width: "220px",
          borderRight: "1px solid #ddd",
          padding: "32px",
          background: "#f7f7f7",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          textAlign: "left", // Align all text to the left
        }}
      >
        <div style={{ fontWeight: "bold", fontSize: "18px", marginBottom: "16px" }}>
          My Dashboard
        </div>
        <nav style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <a href="#" style={{ textDecoration: "none", color: "#333" }}>Home</a>
          <a href="#" style={{ textDecoration: "none", color: "#333" }}>Properties</a>
          <a href="#" style={{ textDecoration: "none", color: "#333" }}>Settings</a>
        </nav>
        <div style={{ marginTop: "16px", fontWeight: "bold", fontSize: "14px", color: "#666" }}>
          Filters
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
          <li><a href="#" style={{ textDecoration: "none", color: "#555" }}>All Cities</a></li>
          <li><a href="#" style={{ textDecoration: "none", color: "#555" }}>Berlin</a></li>
          <li><a href="#" style={{ textDecoration: "none", color: "#555" }}>Munich</a></li>
          <li><a href="#" style={{ textDecoration: "none", color: "#555" }}>Hamburg</a></li>
        </ul>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, padding: "32px", overflowY: "auto" }}>
        <PropertiesPage />
      </main>

      {/* Right Sidebar */}
      <aside
        style={{
          width: "220px",
          borderLeft: "1px solid #ddd",
          padding: "32px",
          background: "#f7f7f7",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          textAlign: "left", // Align all text to the left
        }}
      >
        <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "8px" }}>
          Quick Stats
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
          <li>Total Properties: 5</li>
          <li>Active Listings: 3</li>
          <li>New Messages: 2</li>
          <li>Upcoming Inspections: 1</li>
        </ul>

        <div style={{ marginTop: "16px", fontWeight: "bold", fontSize: "16px" }}>
          Notifications
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
          <li>New inquiry from Berlin property</li>
          <li>Price update available</li>
          <li>Maintenance reminder</li>
        </ul>
      </aside>
    </div>
  );
}