import { Link } from "react-router";
import { MapPin, Mail, Phone } from "lucide-react";
import logo from "@/assets/2b93a076d03408bfcc9d56a88207ddf435100b76.png";

export default function Footer() {
  return (
    <footer className="bg-[#2c4a3b] text-stone-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Wasatch Quail Company" className="h-16 w-16" />
              <div>
                <div className="text-lg font-semibold text-amber-100">Wasatch Quail Company</div>
                <div className="text-sm text-stone-300">Since 2020</div>
              </div>
            </div>
            <p className="text-stone-300 text-sm">
              Providing fresh, locally raised quail eggs to the Kaysville community and beyond.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-amber-100">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-stone-300 hover:text-amber-200 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-stone-300 hover:text-amber-200 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-stone-300 hover:text-amber-200 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-stone-300 hover:text-amber-200 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-amber-100">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-stone-300">
                <MapPin size={20} className="mt-0.5 flex-shrink-0" />
                <span>663 Sunset Drive<br />Kaysville, UT</span>
              </li>
              <li className="flex items-center gap-2 text-stone-300">
                <Mail size={20} className="flex-shrink-0" />
                <span>info@wasatchquail.com</span>
              </li>
              <li className="flex items-center gap-2 text-stone-300">
                <Phone size={20} className="flex-shrink-0" />
                <span>(555) 123-4567</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-600 mt-8 pt-8 text-center text-stone-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Wasatch Quail Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
