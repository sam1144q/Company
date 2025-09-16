// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-ncs-blue text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">NCS & Co.</h3>
            <p className="text-gray-300">
              Your trusted partners in financial excellence.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-ncs-green transition duration-300">About Us</Link></li>
              <li><Link to="/services" className="hover:text-ncs-green transition duration-300">Services</Link></li>
              <li><Link to="/contact" className="hover:text-ncs-green transition duration-300">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-300">
              <li>123 Finance Street, New Delhi, India</li>
              <li className="pt-2">Email: contact@ncsandco.com</li>
              <li>Phone: +91 123-456-7890</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#!" className="text-2xl hover:text-ncs-green transition duration-300"><FaFacebook /></a>
              <a href="#!" className="text-2xl hover:text-ncs-green transition duration-300"><FaTwitter /></a>
              <a href="#!" className="text-2xl hover:text-ncs-green transition duration-300"><FaLinkedin /></a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} NCS & Co. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;