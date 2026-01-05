// src/components/Header.tsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-28">

          {/* LOGO */}
          <div className="flex items-center">
            <Image
              src="/assest/gpitLogo.png"
              alt="GPIT Logo"
              width={150} 
              height={100} 
              className="object-contain"
            />
          </div>

          {/* NAVIGATION */}
          <nav className="hidden md:flex items-center gap-12">
            {['Home', 'About Us', 'Products', 'Contact Us'].map((item) => (
              <Link
                key={item}
                href={
                  item === 'Home'
                    ? '/'
                    : item === 'About Us'
                    ? 'pages/about'     
                    : item === 'Contact Us'
                    ? 'pages/contact'      
                    : `/${item.toLowerCase().replace(' ', '')}`
                }
                className="relative text-gray-800 font-medium hover:text-red-600 transition-colors group"
              >
                {item}
                <span className="absolute left-0 -bottom-1 w-0 h-1 bg-red-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* SEARCH */}
          <div className="hidden lg:block">
            <div className="relative">
              <span className="absolute inset-y-0 left-4 flex items-center text-gray-400">
                <svg
                  className="w-6 h-6 animate-pulse text-red-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35m1.6-5.4a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Search services..."
                className="w-80 pl-14 pr-4 py-3 text-sm rounded-full bg-white border border-gray-200
                           shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:shadow-xl
                           transition-all duration-300 placeholder-gray-400 hover:scale-105"
              />
            </div>
          </div>

          {/* MOBILE MENU */}
          <div className="md:hidden">
            <button className="p-3 rounded-full hover:bg-gray-100 transition transform hover:scale-110">
              <svg
                className="w-6 h-6 text-gray-800"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}

export default Header;
