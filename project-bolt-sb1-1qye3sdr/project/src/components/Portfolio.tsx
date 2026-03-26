import { ExternalLink, Dumbbell, UtensilsCrossed, Scissors, ShoppingBag, Coffee } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      icon: Dumbbell,
      title: 'FitZone Gym',
      category: 'Fitness Center',
      description: 'Modern gym website with class schedules, trainer profiles, and membership plans. Features online booking and WhatsApp contact.',
      image: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-orange-600/20 to-red-600/20',
    },
    {
      icon: UtensilsCrossed,
      title: 'Spice Garden Restaurant',
      category: 'Restaurant',
      description: 'Elegant restaurant website with menu showcase, online reservations, and Google Maps integration for easy location finding.',
      image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-yellow-600/20 to-orange-600/20',
    },
    {
      icon: Scissors,
      title: 'Glamour Salon & Spa',
      category: 'Beauty Salon',
      description: 'Stylish salon website featuring services, pricing, gallery of work, and appointment booking via WhatsApp.',
      image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-pink-600/20 to-red-600/20',
    },
    {
      icon: ShoppingBag,
      title: 'Fashion Hub Boutique',
      category: 'Retail Store',
      description: 'Trendy boutique website with product showcase, seasonal collections, and direct WhatsApp ordering for customers.',
      image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-purple-600/20 to-pink-600/20',
    },
    {
      icon: Coffee,
      title: 'Brew & Beans Cafe',
      category: 'Coffee Shop',
      description: 'Cozy cafe website with menu, specialty drinks, location map, and online ordering through integrated WhatsApp.',
      image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-amber-600/20 to-yellow-600/20',
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our
            <span className="text-red-600"> Portfolio</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Check out these demo websites built for local businesses just like yours
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-red-600 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl"
            >
              <div className="relative h-48 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-50`}></div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm p-3 rounded-lg">
                  <project.icon className="text-red-600" size={24} />
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-600 text-sm font-semibold">{project.category}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>

                <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg">
                  View Live Demo
                  <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-6 text-lg">
            Imagine your business with a website like these
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-black px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
          >
            Start Your Project Today
          </a>
        </div>
      </div>
    </section>
  );
}
