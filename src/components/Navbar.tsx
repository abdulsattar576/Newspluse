"use client";
import Link from "next/link";
import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white fixed w-full z-50 shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold hover:text-yellow-400">
          Daily Drift
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-md hover:bg-gray-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Nav Links */}
        <ul
          className={`flex-col lg:flex-row lg:flex lg:space-x-6 absolute lg:static top-16 left-0 w-full lg:w-auto bg-gradient-to-r from-cyan-500 to-blue-500 lg:bg-transparent transition-all duration-300 ease-in-out ${
            isOpen ? "flex" : "hidden"
          }`}
        >
          {[
            { name: "Home", href: "/" },
            { name: "Business", href: "/business" },
            { name: "Entertainment", href: "/entertainment" },
            { name: "General", href: "/general" },
            { name: "Health", href: "/health" },
            { name: "Science", href: "/science" },
            { name: "Sports", href: "/sports" },
            { name: "Technology", href: "/technology" },
          ].map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="block px-4 py-2 hover:text-yellow-400"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
