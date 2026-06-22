import { Link } from "react-router-dom";
import { 
  FaFacebook, FaTwitter, FaInstagram, FaYoutube, 
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaArrowRight 
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="container mx-auto px-4">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-gray-700">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Fresh‑Drop</h3>
            <p className="text-sm leading-relaxed">
              Order fresh food from the best local restaurants. Fast delivery, great taste, every time.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-white transition"><FaFacebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><FaTwitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><FaInstagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><FaYoutube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-green-400 transition">Home</Link></li>
              <li><Link to="/menu" className="hover:text-green-400 transition">Menu</Link></li>
              <li><Link to="/about" className="hover:text-green-400 transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-green-400 transition">Contact</Link></li>
              <li><Link to="/terms" className="hover:text-green-400 transition">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="text-green-400 mt-1" />
                <span>123 Food Street,<br />Flavor Town, FT 12345</span>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone className="text-green-400" />
                <span>+1 (555) 123‑4567</span>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-green-400" />
                <span>hello@freshdrop.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4">Stay in the Loop</h4>
            <p className="text-sm mb-3">Get exclusive deals and food tips straight to your inbox.</p>
            <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
              
              <div className="flex flex-col gap-2 sm:flex-col">
                <div>
                <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-green-400"
              />
              </div>
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center justify-center gap-1 transition"
              >
                Send <FaArrowRight className="text-sm" />
              </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 pt-6">
          <p>&copy; {new Date().getFullYear()} Fresh‑Drop. All rights reserved.</p>
          <div className="flex gap-4 mt-2 sm:mt-0">
            <Link to="/privacy" className="hover:text-gray-300">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gray-300">Terms</Link>
            <Link to="/cookies" className="hover:text-gray-300">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;