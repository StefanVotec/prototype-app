// src/components/ui/PageHeader.tsx


interface PageHeaderProps {
  title: string;
  style?: React.CSSProperties; // allow custom styles
}

export function PageHeader({ title, style }: PageHeaderProps) {
  return (
    <div
      style={{
        padding: "16px 0",      // top/bottom padding
        borderBottom: "1px solid #eee",
        fontSize: "24px",
        fontWeight: "bold",
        background: "#f9f9f9",
        margin: 0,              // remove default margin
        ...style,               // merge custom styles
      }}
    >
      {title}
    </div>
  );
}