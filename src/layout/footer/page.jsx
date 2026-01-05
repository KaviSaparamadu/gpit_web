import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-white text-xl font-bold mb-4">ALIN GPIT</h3>
            <p className="text-sm leading-6">
              Empowering businesses through cutting-edge software development and innovative digital solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-red-500 transition">Our Story</a></li>
              <li><a href="#" className="hover:text-red-500 transition">Careers</a></li>
              <li><a href="#" className="hover:text-red-500 transition">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-red-500 transition">Web Development</a></li>
              <li><a href="#" className="hover:text-red-500 transition">Mobile Apps</a></li>
              <li><a href="#" className="hover:text-red-500 transition">Cloud Solutions</a></li>
            </ul>
          </div>

          {/* Newsletter/Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Stay Connected</h4>
            <p className="text-sm mb-4">Subscribe to our newsletter for tech updates.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-gray-800 border-none rounded-l-md px-4 py-2 w-full focus:ring-1 focus:ring-red-500"
              />
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-r-md transition">
                Join
              </button>
            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs">
            &copy; {new Date().getFullYear()} Alin Gpit. Software Development Drive Train. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {/* Social Icons Placeholder */}
            <span className="text-xs uppercase tracking-widest text-gray-500">Innovation • Quality • Drive</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;