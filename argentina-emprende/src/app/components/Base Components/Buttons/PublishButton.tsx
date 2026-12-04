import React from "react";

export default function PublishButton({
  handleButton,
}: {
  handleButton: () => void;
}) {
  return (
    <button
      onClick={handleButton}
      className="flex pl-3 pr-4 py-2 rounded-full bg-gradient-brand text-background gap-1 font-bold text-tag items-center w-fit hover:translate-y-[-3px] transition duration-250 cursor-pointer"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        height="24px"
        width="24px"
        fill="#ffffff"
      >
        <path d="M11,13H5V11h6V5h2v6h6v2H13v6H11V13Z" />
      </svg>
      Publicar
    </button>
  );
}
