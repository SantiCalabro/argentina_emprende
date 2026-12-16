"use client";

import { useState } from "react";

export default function CheckboxButton({
  name,
  id,
  handleCheckbox,
  active,
}: {
  name: string;
  id: string;
  handleCheckbox: (e: React.MouseEvent<HTMLInputElement>) => void;
  active: boolean;
}) {
  return (
    <div
      className={`text-caption rounded-full px-4 py-2 border font-bold transition duration-250 ${active ? "border-aprimary text-white bg-primary hover:bg-violet" : "border-gray text-dark hover:border-primary hover:bg-primary hover:text-white"}`}
    >
      <input
        className="hidden"
        type="checkbox"
        name={name}
        id={id}
        onClick={handleCheckbox}
      />
      <label className="cursor-pointer z-10" htmlFor={id}>
        {name}
      </label>
    </div>
  );
}
