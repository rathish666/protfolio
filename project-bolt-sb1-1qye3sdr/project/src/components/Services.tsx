import { Globe, MessageCircle, MapPin, Zap } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Globe,
      title: 'Business Website Creation',
      description: 'Professional, modern websites tailored to your business. Mobile-responsive, fast-loading, and designed to convert visitors into customers.',
      features: ['Custom Design', 'Mobile Responsive', 'Fast Loading', 'SEO Ready'],
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Integration',
      description: 'Connect directly with your customers through WhatsApp. One-click contact buttons that make it easy for clients to reach you instantly.',
      features: ['Click-to-Chat', 'Floating Button', 'Auto Messages', 'Easy Contact'],
    },
    {
      icon: MapPin,
      title: 'Google Maps Integration',
      description: 'Help customers find your physical location effortlessly. Embedded maps with directions, making it easy for people to visit your business.',
      features: ['Location Display', 'Get Directions', 'Business Hours', 'Contact Info'],
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Your website ready in just 2-3 days. No lengthy waiting periods. Quick turnaround without compromising on quality or features.',
      features: ['2-3 Day Delivery', 'Quick Revisions', 'Fast Support', 'Rapid Launch'],
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What We
            <span className="text-red-600"> Offer</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Everything your local business needs to succeed online, delivered fast and built to last
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl border border-gray-700 hover:border-red-600 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl"
            >
              <div className="bg-red-600/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-600/20 transition-colors duration-300">
                <service.icon className="text-red-600" size={32} />
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 mb-4 leading-relaxed">{service.description}</p>

              <div className="space-y-2">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-red-600/10 via-red-600/5 to-red-600/10 border border-red-600/20 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Not Sure What You Need?</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Let's discuss your business goals. I'll recommend the perfect solution for your needs and budget.
          </p>
          <a
            href="#contact"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Get Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
