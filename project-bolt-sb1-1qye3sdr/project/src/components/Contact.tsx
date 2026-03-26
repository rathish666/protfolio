import { useState } from 'react';
import { MessageCircle, Send, Phone, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi! I'm ${formData.name}. I want to build a website for my business. My phone number is ${formData.phone}`;
    window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleWhatsAppDirect = () => {
    window.open('https://wa.me/1234567890?text=Hi! I want to build a website for my business', '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Get
            <span className="text-red-600"> Started</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to take your business online? Contact us today and get your website in just 2-3 days!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-8 text-white mb-8 shadow-2xl">
              <h3 className="text-2xl font-bold mb-4">Prefer WhatsApp?</h3>
              <p className="mb-6 opacity-90">
                Click the button below to start a conversation with us on WhatsApp. We respond instantly!
              </p>
              <button
                onClick={handleWhatsAppDirect}
                className="w-full bg-white text-red-600 py-4 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 hover:shadow-xl"
              >
                <MessageCircle size={24} />
                Chat on WhatsApp Now
              </button>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="bg-red-600/10 p-3 rounded-lg group-hover:bg-red-600/20 transition-colors duration-300">
                  <Phone className="text-red-600" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Phone</h4>
                  <p className="text-gray-400">+91 123 456 7890</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="bg-red-600/10 p-3 rounded-lg group-hover:bg-red-600/20 transition-colors duration-300">
                  <Mail className="text-red-600" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Email</h4>
                  <p className="text-gray-400">info@rapidsitestudio.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="bg-red-600/10 p-3 rounded-lg group-hover:bg-red-600/20 transition-colors duration-300">
                  <MapPin className="text-red-600" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Location</h4>
                  <p className="text-gray-400">Serving businesses across India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-6">Quick Contact Form</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2 font-medium">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors duration-300"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-gray-300 mb-2 font-medium">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors duration-300"
                  placeholder="+91 123 456 7890"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 shadow-lg hover:shadow-red-600/50"
              >
                <Send size={20} />
                Send via WhatsApp
              </button>
            </form>

            <p className="text-gray-500 text-sm mt-6 text-center">
              By contacting us, you agree to our terms of service
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
