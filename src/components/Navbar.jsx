import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-stone-700 text-white p-4 flex flex-wrap justify-between items-center">
      <div className="flex items-center space-x-2 mb-2 sm:mb-0">
      <img src="/logo.jpg" alt="Logo" className="w-8 h-8"/>
      <span className="font-bold text-xl">Kopi Nusantara</span>
      </div>
      <div className="space-x-4 flex flex-wrap justify-center sm:justify-end w-full sm:w-auto">
        {["/", "/products", "/about"].map((path, idx) => {
          const labels = ["Home", "Products", "About"];
          return (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `relative px-2 py-1 transition-colors duration-300 ${
                  isActive
                    ? "text-yellow-300 font-bold after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:bg-yellow-300"
                    : "text-yellow-100 hover:text-yellow-300"
                }`
              }
            >
              {labels[idx]}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
