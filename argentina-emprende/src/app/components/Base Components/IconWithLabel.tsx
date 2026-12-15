import React from "react";

export default function IconWithLabel({
  label,
  icon,
}: {
  label: string[];
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-1">
      {icon}
      {label.map((el, i) => (
        <span key={i} className="text-caption text-gray-2">
          {el} {i !== label.length - 1 && ","}
        </span>
      ))}
    </div>
  );
}
