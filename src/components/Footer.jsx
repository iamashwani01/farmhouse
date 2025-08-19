import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-16">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">HomeCraft</h2>
          <p className="text-gray-400">
            Crafting spaces with excellence in interior design, construction, 
            furniture, plumbing & electrical services.
          </p>
        </div>

        {/* Links */}
        <div>
          
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
          <p className="text-gray-400">📍 Pilani, Rajasthan, India</p>
          <p className="text-gray-400">📞 +91 9876543210</p>
          <p className="text-gray-400">✉️ info@homecraft.com</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} HomeCraft. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
