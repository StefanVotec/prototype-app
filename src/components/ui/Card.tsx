// src/components/ui/Card.tsx
import React from "react";

interface CardProps {
  children: React.ReactNode;
}

export function Card({ children }: CardProps) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "16px",
        borderRadius: "10px",
        marginBottom: "10px",
        background: "#fff",
      }}
    >
      {children}
    </div>
  );
}