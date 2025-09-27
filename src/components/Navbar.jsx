import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";
import { navItems } from "../constants";

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center flex-shrink-0">
          <img className="h-12 w-auto mr-2" src={logo} alt="Logo" />
          <span className="text-lg font-semibold tracking-tight">
            Virtual Infinity
          </span>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center space-x-8">
          {navItems.map((item, index) => (
            <li key={index}>
              <a
                href={item.href}
                className="hover:text-blue-500 transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center space-x-4">
          <a href="#" className="py-2 px-4 border rounded-md hover:bg-red-900 transition-200">
            Sign In
          </a>
          <a
            href="#"
            className="bg-gradient-to-r from-blue-500 to-violet-800 py-2 px-4 rounded-md text-white"
          >
            Create an account
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button onClick={toggleNavbar}>
            {mobileDrawerOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-20 bg-neutral-900 w-full p-8 flex flex-col justify-center items-center lg:hidden">
          <ul className="space-y-6 text-lg">
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  className="hover:text-violet-500 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col space-y-4 mt-8 w-full max-w-xs">
            <a
              href="#"
              className="py-2 px-4 border rounded-md text-center w-full hover:bg-blue-900"
            >
              Sign In
            </a>
            <a
              href="#"
              className="py-2 px-4 rounded-md bg-gradient-to-r from-blue-500 to-violet-800 text-white text-center w-full"
            >
              Create an account
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;