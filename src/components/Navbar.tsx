"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React from "react";

type Props = {};

const Navbar = (props: Props) => {
  const searchParams = useSearchParams();
  const todosFilter = searchParams.get("todos");

  const links = [
    { label: "All Tasks", filter: null, href: "/" },
    { label: "Active", filter: "active", href: "/?todos=active" },
    { label: "Completed", filter: "completed", href: "/?todos=completed" },
  ];

  return (
    <nav className="flex bg-black/5 p-1 rounded-xl border border-black/5 select-none">
      {links.map((link) => {
        const isActive = todosFilter === link.filter;
        return (
          <Link
            key={link.label}
            href={link.href}
            className={`flex-1 text-center py-1.5 px-3 rounded-lg text-xs font-semibold transition-all duration-200 ${
              isActive
                ? "bg-white text-gray-800 shadow-sm"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
};

export default Navbar;
