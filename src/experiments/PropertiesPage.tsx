// src/experiments/PropertiesPage.tsx
import React, { useState } from "react";
import { Button, Card, PageHeader } from "../components/ui";

export function PropertiesPage() {
  const properties = [
    { id: 1, name: "Modern Apartment", city: "Berlin", price: "€1200/mo" },
    { id: 2, name: "Cozy House", city: "Munich", price: "€2200/mo" },
    { id: 3, name: "Luxury Villa", city: "Hamburg", price: "€4500/mo" },
    { id: 4, name: "Studio Flat", city: "Cologne", price: "€900/mo" },
    { id: 5, name: "Loft Space", city: "Frankfurt", price: "€1800/mo" },
  ];

  const tabs = ["All Properties", "Active", "Archived"];
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Full-width PageHeader */}
      <PageHeader
        title="Properties Dashboard"
        style={{ width: "100%", textAlign: "left", paddingLeft: 0, paddingRight: 0 }}
      />

      {/* Tabs */}
      <div style={{ display: "flex", gap: "16px", borderBottom: "1px solid #ddd" }}>
        {tabs.map((tab) => (
          <div
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "8px 16px",
              cursor: "pointer",
              borderBottom: activeTab === tab ? "3px solid #111" : "none",
              fontWeight: activeTab === tab ? "bold" : "normal",
            }}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Action Button */}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Button label="Add Property" />
      </div>

      {/* Property Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "16px",
        }}
      >
        {properties.map((property) => (
          <Card key={property.id}>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3 style={{ margin: 0 }}>{property.name}</h3>
              <p style={{ margin: 0, color: "#555" }}>{property.city}</p>
              <p style={{ margin: 0, fontWeight: "bold" }}>{property.price}</p>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "8px" }}>
                <Button label="View" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}