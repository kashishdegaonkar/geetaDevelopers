import Link from "next/link"
import { Facebook, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-blue-200 bg-gradient-to-b from-white to-blue-50">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-blue-900">Geeta Developers</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pune-based construction and development company building trust through quality and timely delivery.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-blue-900">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 font-semibold text-blue-900">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2 text-gray-600">
                <MapPin className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Pune, Maharashtra, India</span>
              </li>
              <li className="flex gap-2 text-gray-600">
                <Phone className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>+91-00000-00000</span>
              </li>
              <li className="flex gap-2 text-gray-600">
                <Mail className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>info@geetadevelopers.in</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-4 font-semibold text-blue-900">Follow Us</h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-200 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-600">© {new Date().getFullYear()} Geeta Developers. All rights reserved.</p>
            <p className="text-xs text-gray-600">Crafted with care — Blue, Beige & Red Theme</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
