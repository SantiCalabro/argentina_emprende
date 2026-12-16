import React from "react";

export default function UserAvatar({
  firstName,
  lastName,
}: {
  firstName: string;
  lastName: string;
}) {
  return (
    <div className=" w-8 h-8 rounded-full flex justify-center items-center bg-soft-pink">
      {firstName.slice(0, 1)} {lastName.slice(0, 1)}
    </div>
  );
}
