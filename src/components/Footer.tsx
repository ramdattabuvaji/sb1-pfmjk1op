import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <a href="/" className="inline-block mb-4">
              <img
                src="/MOOVI-Logo.svg"
                alt="Moovi.ai"
                className="h-12 w-auto transition-transform duration-300 hover:scale-105"
              />
            </a>
            <p className="text-gray-400 text-lg mb-6 max-w-md">
              Your personal movie discovery platform. Find the perfect content across all streaming services.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>Powered by</span>
              <span className="text-[#FF0000] font-semibold">Perplexity AI</span>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-400 hover:text-[#FF0000] transition-colors duration-200">
                  About
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-gray-400 hover:text-[#FF0000] transition-colors duration-200">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#platforms" className="text-gray-400 hover:text-[#FF0000] transition-colors duration-200">
                  Supported Platforms
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-[#FF0000] transition-colors duration-200">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center hover:bg-[#FF0000] transition-all duration-300 hover:scale-110"
              >
                <Facebook className="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center hover:bg-[#FF0000] transition-all duration-300 hover:scale-110"
              >
                <Twitter className="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center hover:bg-[#FF0000] transition-all duration-300 hover:scale-110"
              >
                <Instagram className="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center hover:bg-[#FF0000] transition-all duration-300 hover:scale-110"
              >
                <Youtube className="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              © 2025 Moovi.ai. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-[#FF0000] transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-[#FF0000] transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-[#FF0000] transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
