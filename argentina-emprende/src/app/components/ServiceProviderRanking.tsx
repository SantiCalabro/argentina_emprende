import React from "react";
import UserAvatar from "./Base Components/UserAvatar";
import StarIcon from "./icons/StarIcon";
import IServiceProvider from "../interfaces/IServiceProvider";

export default function ServiceProviderRanking({
  props,
}: {
  props: IServiceProvider;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4 w-full">
        <UserAvatar
          initials={`${props.firstName.slice(0, 1)}${props.lastName.slice(0, 1)}`}
        />
        <div className="flex flex-col  w-full">
          <h4 className="text-h4 text-dark font-bold">{`${props.firstName} ${props.lastName}`}</h4>

          <div className="flex items-center gap-2 ">
            {props.categories &&
              props.categories.map((el, i) => (
                <p key={i} className="text-body text-gray-2  ">
                  {i !== props.categories.length - 1 ? `${el} ·` : el}
                </p>
              ))}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1 font-bold">
        <StarIcon count={0} style="fill-hightlight " /> {props.ranking}
      </div>
    </div>
  );
}
