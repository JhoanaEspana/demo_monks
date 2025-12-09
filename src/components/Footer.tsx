'use client';

import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-16" role="contentinfo">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl mb-4">StyleHub</h3>
            <p className="text-gray-400">
              Your destination for premium products and exceptional style.
            </p>
          </div>
          <nav aria-label="Shop links">
            <h4 className="mb-4">Shop</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link
                  href="/products"
                  className="hover:text-white transition-colors focus-visible-ring rounded"
                >
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-white transition-colors focus-visible-ring rounded"
                >
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-white transition-colors focus-visible-ring rounded"
                >
                  Collections
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-white transition-colors focus-visible-ring rounded"
                >
                  Sale
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Support links">
            <h4 className="mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors focus-visible-ring rounded"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping"
                  className="hover:text-white transition-colors focus-visible-ring rounded"
                >
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link
                  href="/returns"
                  className="hover:text-white transition-colors focus-visible-ring rounded"
                >
                  Returns
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-white transition-colors focus-visible-ring rounded"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </nav>
          <div>
            <h4 className="mb-4">Stay Connected</h4>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter for exclusive offers.
            </p>
            <div className="flex gap-4" role="list" aria-label="Social media links">
              <a
                href="#"
                className="hover:text-gray-300 transition-colors focus-visible-ring rounded"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="#"
                className="hover:text-gray-300 transition-colors focus-visible-ring rounded"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="#"
                className="hover:text-gray-300 transition-colors focus-visible-ring rounded"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="#"
                className="hover:text-gray-300 transition-colors focus-visible-ring rounded"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} StyleHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
