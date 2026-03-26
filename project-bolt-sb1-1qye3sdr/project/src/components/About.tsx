import { Target, Zap, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Your Success Is
              <span className="block text-red-600">Our Mission</span>
            </h2>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              I'm a passionate web developer dedicated to helping local businesses thrive in the digital world. With expertise in modern web technologies, I create websites that don't just look good—they deliver real results.
            </p>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Every website I build is designed with one goal: to bring you more customers. From gyms to restaurants, salons to retail stores, I understand what local businesses need to succeed online.
            </p>

            <div className="space-y-4">
              {[
                { icon: Target, text: 'Results-Driven Approach' },
                { icon: Zap, text: 'Lightning-Fast Development' },
                { icon: Award, text: 'Premium Quality Guaranteed' },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4 group">
                  <div className="bg-red-600/10 p-3 rounded-lg group-hover:bg-red-600/20 transition-colors duration-300">
                    <item.icon className="text-red-600" size={24} />
                  </div>
                  <span className="text-gray-300 text-lg">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent rounded-2xl blur-2xl"></div>
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-700 shadow-2xl">
              <div className="space-y-6">
                <div className="border-l-4 border-red-600 pl-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Why Choose Me?</h3>
                  <p className="text-gray-400">I focus on what matters most to your business</p>
                </div>

                <div className="space-y-4">
                  <div className="bg-black/50 p-4 rounded-lg border border-gray-700">
                    <h4 className="text-white font-semibold mb-2">Mobile-First Design</h4>
                    <p className="text-gray-400 text-sm">Your customers are on their phones. Your website will look perfect on every device.</p>
                  </div>

                  <div className="bg-black/50 p-4 rounded-lg border border-gray-700">
                    <h4 className="text-white font-semibold mb-2">SEO Optimized</h4>
                    <p className="text-gray-400 text-sm">Get found on Google. Every site is built with search engines in mind.</p>
                  </div>

                  <div className="bg-black/50 p-4 rounded-lg border border-gray-700">
                    <h4 className="text-white font-semibold mb-2">Ongoing Support</h4>
                    <p className="text-gray-400 text-sm">I'm here even after launch. Your success is my success.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
