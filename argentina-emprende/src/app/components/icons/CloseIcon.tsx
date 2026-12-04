import React from "react";

export default function CloseIcon({
  style,
  handleMenu,
}: {
  style: string;
  handleMenu: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button onClick={handleMenu} name="Close">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        className={style}
      >
        <path d="M14.2929 4.29289C14.6834 3.90237 15.3164 3.90237 15.707 4.29289C16.0975 4.68342 16.0975 5.31643 15.707 5.70696L5.70696 15.707C5.31643 16.0975 4.68342 16.0975 4.29289 15.707C3.90237 15.3164 3.90237 14.6834 4.29289 14.2929L14.2929 4.29289Z" />
        <path d="M4.29289 4.29289C4.68342 3.90237 5.31643 3.90237 5.70696 4.29289L15.707 14.2929C16.0975 14.6834 16.0975 15.3164 15.707 15.707C15.3164 16.0975 14.6834 16.0975 14.2929 15.707L4.29289 5.70696C3.90237 5.31643 3.90237 4.68342 4.29289 4.29289Z" />
      </svg>
    </button>
  );
}
