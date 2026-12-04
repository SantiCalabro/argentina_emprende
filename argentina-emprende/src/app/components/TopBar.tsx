"use client";
import React, { useState } from "react";
import Searchbar from "./Base Components/Searchbar";
import PublishButton from "./Base Components/Buttons/PublishButton";
import Notifications from "./Base Components/Notifications";
import UserAvatar from "./Base Components/UserAvatar";
import PublishComponent from "./PublishComponent";

export default function TopBar() {
  const [active, setActive] = useState(false);

  const handleButton = () => {
    setActive(!active);
  };
  return (
    <div className="hidden md:flex items-center w-full justify-between  relative">
      <Searchbar />
      <div className="flex items-center gap-4 ">
        <PublishButton handleButton={handleButton} />
        <div
          className={`${active ? "absolute z-100 top-11 right-26 max-w-[300px]" : "hidden"}`}
        >
          <PublishComponent />
        </div>
        <Notifications notifications={4} style="fill-gray-2" />
        <UserAvatar initials="SC" />
      </div>
    </div>
  );
}
