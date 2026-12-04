import Link from "next/link";
import INavigation from "../interfaces/INavigation";

export default function DesktopMenuItem({ element }: { element: INavigation }) {
  return (
    <>
      {element.isActive ? (
        <Link href={element.link}>
          <div className=" cursor-pointer flex items-center gap-2 transition duration-300 hover:bg-primary rounded-sm px-3 py-2">
            {element.icon}
            <span
              className={`${element.isActive ? "text-white" : "text-white/50"} text-tag font-bold`}
            >
              {element.label}
            </span>
            {!element.isActive && (
              <span className="bg-soft-pink text-highlight px-3 py-1 rounded-full text-caption">
                Pronto
              </span>
            )}
          </div>
        </Link>
      ) : (
        <div className=" flex items-center gap-2  rounded-sm px-3 py-2">
          {element.icon}
          <span
            className={`${element.isActive ? "text-white" : "text-white/50"} text-tag font-bold`}
          >
            {element.label}
          </span>
          {!element.isActive && (
            <span className="bg-highlight-soft text-highlight px-3 py-1 rounded-full text-caption">
              Pronto
            </span>
          )}
        </div>
      )}
    </>
  );
}
