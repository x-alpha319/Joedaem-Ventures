import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="bg-white shadow-md">
      <div className=" px-6 py-4 flex justify-between items-center hover:bg-gray-300">
        <div className="flex items-center space-x-3">
          <img
            src="/Jv_logo.jpeg"
            alt="logo"
            className="w-12 h-12 rounded-full border-2 border-gray-300"
          />
          <span className="text-gray-900 font-serif font-bold text-2xl">
            Joedaem Ventures
          </span>
        </div>

        <nav className="hidden md:flex items-center space-x-6 text-gray-700 font-semibold">
          <ul className="flex space-x-6 items-center">
            {[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
              { name: "Contact", path: "/contact" },
            ].map((link) => (
              <li key={link.name}>
                <a
                  href={link.path}
                  className="px-4 py-2 rounded-md hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}

            <li>
              <input
                type="text"
                className="border border-gray-300 rounded-md px-4 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                placeholder="Search..."
              />
            </li>
          </ul>
        </nav>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-gray-700 focus:outline-none"
          >
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-4">
          <ul className="flex flex-col space-y-3 text-gray-700 font-semibold">
            {[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
              { name: "Contact", path: "/contact" },
            ].map((link) => (
              <li key={link.name}>
                <a
                  href={link.path}
                  className="px-4 py-2 rounded-md hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}

            <li>
              <input
                type="text"
                className="border border-gray-300 rounded-md px-4 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                placeholder="Search..."
              />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Header;
