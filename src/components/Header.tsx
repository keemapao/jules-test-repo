// src/components/Header.tsx
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent text-white">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold font-anybody">LocalHost</div>
        <ul className="flex space-x-8">
          <li>
            <a href="/about" className="hover:text-gray-300">About</a>
          </li>
          <li>
            <a href="/campuses" className="hover:text-gray-300">Campuses</a>
          </li>
          <li>
            <a href="/content" className="hover:text-gray-300">Content</a>
          </li>
          <li>
            <a href="/faq" className="hover:text-gray-300">FAQs</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
