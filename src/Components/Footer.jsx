// Footer.jsx
import React from "react";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 py-12 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
        {/* About */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">
            Joedaem Ventures
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Empowering visionary founders with strategic guidance, operational
            support, and access to capital. Together, we scale innovative
            ventures for long-term success.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#home" className="hover:text-cyan-400">
                Home
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-cyan-400">
                Services
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-cyan-400">
                About
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-cyan-400">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-cyan-400">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-cyan-400">
              <Twitter size={20} />
            </a>
            <a href="#" className="hover:text-cyan-400">
              <Instagram size={20} />
            </a>
            <a href="#" className="hover:text-cyan-400">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Joedaem Ventures. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
