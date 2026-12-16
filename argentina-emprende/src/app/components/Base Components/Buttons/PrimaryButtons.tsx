import React from "react";

export default function PrimaryButtons({
  primaryLabel,
  secondaryLabel,
  vertical,
  handlePrimaryButton,
  handleSecondaryButton,
}: {
  primaryLabel?: string;
  secondaryLabel: string;
  vertical?: boolean;
  handlePrimaryButton?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  handleSecondaryButton?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <div className={` flex gap-2 justify-end z-10 ${vertical && "flex-col"}`}>
      {secondaryLabel && (
        <button
          onClick={handlePrimaryButton && handlePrimaryButton}
          className="cursor-pointer px-4 py-2 rounded-full font-bold border border-gray hover:bg-gray transition duration-250 text-dark"
        >
          {secondaryLabel}
        </button>
      )}
      {primaryLabel && (
        <button
          onClick={handleSecondaryButton && handleSecondaryButton}
          className="cursor-pointer px-4 py-2 rounded-full font-bold border border-primary bg-primary hover:bg-transparent transition duration-250 text-white hover:text-primary"
        >
          {primaryLabel}
        </button>
      )}
    </div>
  );
}
