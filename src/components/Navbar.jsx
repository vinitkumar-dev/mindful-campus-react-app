import { useState } from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white dark:bg-gray-900 shadow-md z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-indigo-600">
          MindfulCampus
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link to="/journal" className="hover:text-indigo-600">Journal</Link>
          <Link to="/chatbot" className="hover:text-indigo-600">Chatbot</Link>
          <Link to="/peersupport" className="hover:text-indigo-600">Peer Support</Link>
          <Link to="/admin" className="hover:text-indigo-600">Admin</Link>
          <Link to="/about" className="hover:text-indigo-600">About</Link>
          <Link to="/contact" className="hover:text-indigo-600">Contact</Link>
          <ThemeToggle />
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col space-y-4 px-6 pb-4 bg-white dark:bg-gray-900">
          <Link onClick={() => setOpen(false)} to="/journal">Journal</Link>
          <Link onClick={() => setOpen(false)} to="/chatbot">Chatbot</Link>
          <Link onClick={() => setOpen(false)} to="/peersupport">Peer Support</Link>
          <Link onClick={() => setOpen(false)} to="/admin">Admin</Link>
          <Link onClick={() => setOpen(false)} to="/about">About</Link>
          <Link onClick={() => setOpen(false)} to="/contact">Contact</Link>
          <ThemeToggle />
        </div>
      )}
    </nav>
  );
}