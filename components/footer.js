import { Linkedin, Send, MessageCircle, Phone, Percent, Award, Truck } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-600 text-white bg-black/20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 mb-8">
          {/* Logo and Tagline Section */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold mb-4">Logo</h2>
            <p className="text-gray-300 mb-6">Unleash Your Journey with Us</p>

            {/* Social Media Icons */}
            <div className="mb-6">
              <p className="text-sm text-gray-300 mb-3">Keep in touch</p>
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-gray-500 rounded flex items-center justify-center hover:bg-gray-400 transition-colors cursor-pointer">
                  <Linkedin size={16} />
                </div>
                <div className="w-8 h-8 bg-gray-500 rounded flex items-center justify-center hover:bg-gray-400 transition-colors cursor-pointer">
                  <Send size={16} />
                </div>
                <div className="w-8 h-8 bg-gray-500 rounded flex items-center justify-center hover:bg-gray-400 transition-colors cursor-pointer">
                  <MessageCircle size={16} />
                </div>
                <div className="w-8 h-8 bg-gray-500 rounded flex items-center justify-center hover:bg-gray-400 transition-colors cursor-pointer">
                  <Phone size={16} />
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex space-x-6">
              <div className="text-center">
                <Percent className="w-6 h-6 mx-auto mb-1" />
                <p className="text-xs text-gray-300">100%</p>
                <p className="text-xs text-gray-300">Original</p>
              </div>
              <div className="text-center">
                <Award className="w-6 h-6 mx-auto mb-1" />
                <p className="text-xs text-gray-300">XM</p>
                <p className="text-xs text-gray-300">Premium</p>
                <p className="text-xs text-gray-300">Quality</p>
              </div>
              <div className="text-center">
                <Truck className="w-6 h-6 mx-auto mb-1" />
                <p className="text-xs text-gray-300">Trusted</p>
                <p className="text-xs text-gray-300">Seller</p>
              </div>
            </div>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="font-semibold text-gray-200 mb-4">Customer Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Questions & Answers
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-gray-200 mb-4">Social</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Policies & Legal */}
          <div>
            <h3 className="font-semibold text-gray-200 mb-4">Policies & Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Terms and Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Payment & Security */}
          <div>
            <h3 className="font-semibold text-gray-200 mb-4">Payment & Security</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-gray-300 text-sm">Accepted Payment</span>
              </li>
              <li>
                <span className="text-gray-300 text-sm">Methods</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="border-t border-gray-500 pt-8">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-200">Start Your Journey with Us!</h3>
          </div>
        </div>
      </div>
    </footer>
  )
}
