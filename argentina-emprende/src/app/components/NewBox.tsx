import Link from "next/link";
import exampleImage from "../assets/imagen-ejemplo.jpeg";
import Image from "next/image";
export default function NewBox({
  source,
  title,
  created_at,
  link,
}: {
  source: string;
  title: string;
  created_at: string;
  link: string;
}) {
  return (
    <Link href={link}>
      <div className="flex items-center gap-4">
        <div className=" rounded-lg overflow-hidden min-w-[100px] h-[100px] relative">
          <Image
            src={exampleImage}
            alt="Example image"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-highlight uppercase font-bold text-body">
            {source}
          </p>
          <h3 className="text-dark text-h3 font-bold">{title}</h3>
          <span className="text-body-sm text-gray-2">{created_at}</span>
        </div>
      </div>
    </Link>
  );
}
