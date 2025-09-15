import { Linkedin, Send, MessageCircle, Phone, Percent, Award, Truck } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="gap-20 flex">
          {/* Logo and Tagline Section */}
          <div className="border-r border-gray-600 pr-10">
            <h2 className="text-3xl font-bold mb-4 text-white">Logo</h2>
            <p className="text-gray-300 mb-6">Unleash Your Journey with Us</p>

            {/* Social Media Icons */}
            <div className="mb-6">
              <p className="text-sm text-gray-300 mb-3">Keep in touch</p>
              <div className="flex space-x-3">
                <div className="w-7 h-7 bg-white rounded flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <Linkedin fill size={16} className="text-black" />
                </div>
                <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <Send size={16} fill className="text-black" />
                </div>
                <div className="w-7 h-7 bg-white rounded flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <MessageCircle fill size={16} className="text-black" />
                </div>
                <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <Phone fill size={16} className="text-black" />
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex space-x-8">
              <div className="text-center">
                <Percent className="w-6 h-6 mx-auto mb-1 text-white" />
                <p className="text-xs text-gray-300">100%</p>
                <p className="text-xs text-gray-300">Original</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-white mb-1">XM</p>
                <p className="text-xs text-gray-300">XM</p>
                <p className="text-xs text-gray-300">Premium</p>
                <p className="text-xs text-gray-300">Quality</p>
              </div>
              <div className="text-center">
                <Truck className="w-6 h-6 mx-auto mb-1 text-white" />
                <p className="text-xs text-gray-300">Trusted</p>
                <p className="text-xs text-gray-300">Seller</p>
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-8 items-center justify-center">
            <div className="flex w-full justify-evenly">
              {/* Customer Support */}
              <div>
                <h3 className="font-semibold text-white mb-4">Customer Support</h3>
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
                <h3 className="font-semibold text-white mb-4">Social</h3>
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
                <h3 className="font-semibold text-white mb-4">Policies & Legal</h3>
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
                <h3 className="font-semibold text-white mb-4">Payment & Security</h3>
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
            <div className="border-t w-full border-gray-600 pt-8">
              <div className="text-center">
                <h3 className="text-xl font-semibold text-white">Start Your journey with Us!</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
