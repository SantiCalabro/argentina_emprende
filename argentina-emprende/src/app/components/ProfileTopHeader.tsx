import React from "react";
import IUser from "../interfaces/IUser";
import Image from "next/image";
import MarkerIcon from "./icons/MarkerIcon";
import ReviewsResume from "./Base Components/ReviewsResume";
import { formatTimeAgo } from "../utils/formatTimeAgo";
import Link from "next/link";
import LikeIcon from "./icons/LikeIcon";

export default function ProfileTopHeader({ user }: { user: IUser }) {
  return (
    <>
      <div className="banner w-full h-[150px] rounded-lg bg-gradient-brand "></div>
      <div className="flex w-full px-[20px]">
        {user.avatar_url ? (
          <div className="h-[150px] w-[150px] rounded-full border-[2px] border-white flex items-center justify-center p-4 relative top-[-50px] ">
            <Image
              src={user.avatar_url}
              width={100}
              height={100}
              alt="Avatar image"
              fill
              objectFit="cover"
            />
          </div>
        ) : (
          <div className="h-[150px] w-[160px] rounded-full border-[2px] border-white flex items-center justify-center bg-soft-pink p-4 relative top-[-50px] ">
            <span className="text-dark font-bold text-h3">
              {user.first_name.slice(0, 1)} {user.last_name.slice(0, 1)}{" "}
            </span>
          </div>
        )}
        <div className="flex flex-col ml-[20px] mt-[10px] w-full">
          <h1 className="text-h1 font-bold text-dark">
            {user.first_name} {user.last_name}
          </h1>
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <MarkerIcon style="fill-gray-2" />
                {user.location.name}
              </div>
              <ReviewsResume services={user.services} />
              <span className="text-caption text-gray-2">
                Miembro desde {formatTimeAgo(user.createdAt)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={user.whatsapp}
                className="text-white font-bold w-fit px-4 py-2 rounded-full bg-primary border-primary hover:bg-transparent hover:text-primary transition duration-250"
              >
                Contactar por WhatsApp
              </Link>
              <LikeIcon
                active={false}
                styleActive=""
                styleInactive="fill-dark"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
