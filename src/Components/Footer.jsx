import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#eef3ff] mt-20 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold text-green-700">
              ReBook
            </h2>

            <p className="text-gray-600 mt-5 leading-7">
              Empowering readers to participate in a sustainable
              book economy.
            </p>
          </div>

          {/* Marketplace */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              Marketplace
            </h3>

            <ul className="space-y-3 text-gray-600">
              <li>
                <a href="#" className="hover:text-green-600">
                  About Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-green-600">
                  Help Center
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-green-600">
                  Shipping Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              Community
            </h3>

            <ul className="space-y-3 text-gray-600">
              <li>
                <a href="#" className="hover:text-green-600">
                  Terms of Service
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-green-600">
                  Privacy
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-green-600">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              Newsletter
            </h3>

            <div className="flex rounded-lg overflow-hidden border bg-white">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 px-4 py-3 outline-none"
              />

              <button className="bg-green-600 hover:bg-green-700 text-white px-6">
                Join
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-300 py-5">
        <p className="text-center text-sm text-gray-500">
          © 2024 ReBook Circular Economy. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;