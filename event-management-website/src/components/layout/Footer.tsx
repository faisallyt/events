import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      {/* Main Footer */}
      <div className="container-custom py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-3xl font-bold mb-6 font-display tracking-tight">
              EVENT<span className="text-gray-500">VISTA</span>
            </h3>
            <p className="text-gray-400 mb-6 font-light leading-relaxed">
              Delhi NCR&apos;s premier event management platform. Creating
              unforgettable experiences since 2015.
            </p>
            <div className="flex space-x-4">
              {["Fb", "Ig", "Tw", "Li"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 border border-gray-700 hover:border-white flex items-center justify-center text-xs font-medium hover:bg-white hover:text-black transition-all duration-300">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Weddings",
                "Corporate",
                "Cultural",
                "Private Events",
                "Venues",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors font-light">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-6 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-3">
              {[
                "About Us",
                "Gallery",
                "Testimonials",
                "Contact",
                "Careers",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors font-light">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                <span className="text-gray-400 font-light">
                  Connaught Place
                  <br />
                  New Delhi - 110001
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <a
                  href="tel:+911234567890"
                  className="text-gray-400 hover:text-white transition-colors font-light">
                  +91 12345 67890
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <a
                  href="mailto:hello@eventvista.com"
                  className="text-gray-400 hover:text-white transition-colors font-light">
                  hello@eventvista.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm font-light">
              © {currentYear} EventVista. All rights reserved.
            </p>
            <div className="flex space-x-8 text-sm">
              <Link
                href="#"
                className="text-gray-500 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-gray-500 hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
