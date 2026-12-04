import React from "react";

export default function HeaderCommunity({ community }: { community: string }) {
  return (
    <div className="header flex items-center gap-4  h-fit">
      <div className="bg-highlight text-background w-[40px] h-[40px] flex items-center justify-center rounded-sm">
        EV
      </div>
      <div className="flex flex-col">
        <p className="text-soft-pink uppercase font-bold text-caption">
          Entre vecinos
        </p>
        <span className="font-bold text-h3 text-background">{community}</span>
      </div>
    </div>
  );
}
