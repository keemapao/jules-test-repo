// src/components/Footer.tsx
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-20">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="footer-section">
          <h3 className="text-2xl font-bold font-anybody">Stay updated.</h3>
          <p className="mt-4">
            Get notified about special events, opportunities and announcements.
          </p>
          <div className="mt-4 flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-l-lg"
            />
            <button className="px-4 py-2 bg-white text-black font-bold rounded-r-lg">
              Subscribe
            </button>
          </div>
        </div>
        <div className="footer-section">
          <h3 className="text-2xl font-bold font-anybody">Navigation</h3>
          <ul className="mt-4 space-y-2">
            <li>
              <a href="/" className="hover:text-gray-300">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-gray-300">
                About Us
              </a>
            </li>
            <li>
              <a href="/campuses" className="hover:text-gray-300">
                Campuses
              </a>
            </li>
            <li>
              <a href="/content" className="hover:text-gray-300">
                Content
              </a>
            </li>
            <li>
              <a href="/faq" className="hover:text-gray-300">
                FAQs
              </a>
            </li>
            <li>
              <a
                href="https://forms.gle/7TdCcEJagCebHqtq8"
                className="hover:text-gray-300"
              >
                Work With Us
              </a>
            </li>
          </ul>
        </div>
        <div className="footer-section">
          <h3 className="text-2xl font-bold font-anybody">Documentation</h3>
          <ul className="mt-4 space-y-2">
            <li>
              <a href="/privacy-policy" className="hover:text-gray-300">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms-of-conduct" className="hover:text-gray-300">
                Terms of Conduct
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-12 text-center text-gray-500">
        <p>© 2025 LocalHost Partners Ltd. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
