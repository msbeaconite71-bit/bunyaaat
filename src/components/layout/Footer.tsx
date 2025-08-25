import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      {/* Newsletter and Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Help Section */}
          <div>
            <h5 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Help
            </h5>
            <ul className="space-y-2">
              <li>
                <Link href="/shipping" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Shipping
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-600 hover:text-gray-900 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Size Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* About Section */}
          <div>
            <h5 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              About Bunyaat
            </h5>
            <p className="text-gray-600 text-sm mb-4">
              Driven by a passion for handcrafted crochet and timeless elegance, 
              Bunyaat offers unique pieces made with care and dedication.
            </p>
            <Link href="/our-story" className="text-gray-900 hover:text-gray-700 transition-colors text-sm font-medium">
              Our Story →
            </Link>
          </div>

          {/* Newsletter Section */}
          <div>
            <h5 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Newsletter
            </h5>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              />
              <button className="w-full bg-gray-900 text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors text-sm font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link href="/" className="text-2xl font-serif text-gray-900">
              Bunyaat
            </Link>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Customer Care */}
            <div>
              <h6 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Customer Care
              </h6>
              <ul className="space-y-2">
                <li>
                  <Link href="/shipping" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                    Shipping
                  </Link>
                </li>
                <li>
                  <Link href="/returns" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                    Returns
                  </Link>
                </li>
                <li>
                  <Link href="/size-guide" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                    Size Guide
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h6 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Contact Us
              </h6>
              <p className="text-gray-600 text-sm mb-2">info@bunyaat.com</p>
              <div className="flex space-x-4">
                <Link href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Facebook
                </Link>
                <Link href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Instagram
                </Link>
                <Link href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Pinterest
                </Link>
              </div>
            </div>

            {/* Visit */}
            <div>
              <h6 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Visit Us
              </h6>
              <p className="text-gray-600 text-sm">Online Only</p>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © 2024 Bunyaat. All Rights Reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
