import React from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import logo from '../../assets/logo/logo.png';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={logo} 
                alt="VTPL Logo" 
                className="h-10 w-auto"
              />
              <span className="text-2xl font-bold">VTPL</span>
            </div>
            <p className="text-gray-400 text-sm">
              Building a sustainable and clean India through efficient waste management.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#home" className="hover:text-primary-400 transition">Home</a></li>
              <li><a href="#services" className="hover:text-primary-400 transition">Services</a></li>
              <li><a href="#about" className="hover:text-primary-400 transition">About Us</a></li>
              <li><a href="#contact" className="hover:text-primary-400 transition">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Door-to-Door Collection</li>
              <li>Material Recovery Facility</li>
              <li>Composting Solutions</li>
              <li>IEC Campaigns</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-center">
                <FaMapMarkerAlt className="text-primary-500 mr-3" />
                Kabir nagar, Raipur

Chhattisgarh
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-primary-500 mr-3" />
                vinaytechedu@gmail.com
              </li>
              <li className="flex items-center">
                <FaPhone className="text-primary-500 mr-3" />
                +918319290682
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 VTPL. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition">
              <FaTwitter />
            </a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition">
              <FaInstagram />
            </a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
