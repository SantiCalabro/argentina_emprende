import React from "react";

export default function UserAvatar({ initials }: { initials: string }) {
  return (
    <div className=" w-8 h-8 rounded-full flex justify-center items-center bg-gray-1">
      {initials}
    </div>
  );
}
