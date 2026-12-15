import React from "react";

export default function Chip({ label, type }: { label: string; type: string }) {
  return (
    <span
      className={`flex text-tag px-3 py-1 rounded-full  ${type === "category" ? "bg-soft-pink  text-primary" : type === "success" ? "bg-success-light  text-success" : type === "error" ? "bg-error-light  text-error" : ""}`}
    >
      {label}
    </span>
  );
}
