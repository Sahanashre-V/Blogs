import { useState } from "react";
import { PlusCircle } from "lucide-react";

export function Navbar({ onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button 
            onClick={() => onNavigate("home")}
            className="text-2xl font-bold text-orange-600 hover:text-orange-700 transition"
          >
            MyBlog
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => onNavigate("home")}
              className="text-gray-700 hover:text-orange-600 transition font-medium"
            >
              Home
            </button>
            <button
              onClick={() => onNavigate("about")}
              className="text-gray-700 hover:text-orange-600 transition font-medium"
            >
              About
            </button>
            <button
              onClick={() => onNavigate("post-blog")}
              className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-full hover:bg-orange-700 transition font-semibold shadow-sm"
            >
              <PlusCircle size={18} />
              Post Blog
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-orange-600 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md">
          <div className="px-4 py-3 space-y-2">
            <button
              onClick={() => { onNavigate("home"); setIsOpen(false); }}
              className="block w-full text-left px-3 py-2 rounded-lg text-gray-700 hover:bg-orange-50"
            >
              Home
            </button>
            <button
              onClick={() => { onNavigate("about"); setIsOpen(false); }}
              className="block w-full text-left px-3 py-2 rounded-lg text-gray-700 hover:bg-orange-50"
            >
              About
            </button>
            <button
              onClick={() => { onNavigate("post-blog"); setIsOpen(false); }}
              className="flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-white bg-orange-600 hover:bg-orange-700 font-semibold"
            >
              <PlusCircle size={18} />
              Post Blog
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
