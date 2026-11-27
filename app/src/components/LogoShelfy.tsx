import type React from "react";
import { BookIcon } from "../assets/icons/Icons";

function LogoShelfy({
  className = "",
  ...props
}: React.BaseHTMLAttributes<HTMLDivElement>) {
  return (
    <header
      className={`flex gap-2.5 justify-start items-center text-text-accent ${className}`}
      {...props}
    >
      <BookIcon className="shrink-0 w-full h-full" />
      <h2 className="font-extrabold text-lg md:text-[26px] ">Shelfy</h2>
    </header>
  );
}

export default LogoShelfy;
