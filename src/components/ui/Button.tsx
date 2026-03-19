export function Button({ label }: { label: string }) {
    return (
      <button style={{
        padding: "10px 16px",
        background: "#111",
        color: "white",
        borderRadius: "8px",
        border: "none"
      }}>
        {label}
      </button>
    );
  }