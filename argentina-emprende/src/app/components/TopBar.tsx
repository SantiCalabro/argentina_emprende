import React from "react";
import Searchbar from "./Base Components/Searchbar";
import PublishButton from "./Base Components/Buttons/PublishButton";
import Notifications from "./Base Components/Notifications";
import UserAvatar from "./Base Components/UserAvatar";

export default function TopBar() {
  return (
    <div className="flex items-center w-full justify-between">
      <Searchbar />
      <div className="flex items-center gap-4">
        <PublishButton />
        <Notifications notifications={4} style="fill-gray-2" />
        <UserAvatar initials="SC" />
      </div>
    </div>
  );
}
