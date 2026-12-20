"use client";

export default function ProtectPortfolio({ children }) {
  return (
    <div
      className="bg-[#050505] select-none"
      onContextMenu={(event) => event.preventDefault()}
      onDragStart={(event) => event.preventDefault()}
    >
      {children}
    </div>
  );
}
