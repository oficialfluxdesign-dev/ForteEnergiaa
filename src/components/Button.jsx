import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Button({
  children,
  to = "/contato",
  className = "",
}) {
  return (
    <Link
      to={to}
      className={`
        group
        inline-flex
        items-center
        gap-3
        rounded-full
        bg-white
        p-[5px]
        text-[16px]
        font-medium
        text-[#0754A5]
        transition-all
        duration-300
        ${className}
      `}
    >
      <span className="whitespace-nowrap rounded-full bg-[#FFE300] px-[23px] py-[10px]">
        {children}
      </span>

      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white pr-2">
        <ArrowUpRight
          size={20}
          strokeWidth={1.8}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </Link>
  );
}