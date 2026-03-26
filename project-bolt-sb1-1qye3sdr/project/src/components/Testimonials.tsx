import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      business: 'PowerFit Gym, Mumbai',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: "RapidSite Studio transformed my gym's online presence. Within a week of launching the website, I got 15 new membership inquiries through WhatsApp! The website looks professional and loads super fast on phones. Best investment I've made for my business.",
    },
    {
      name: 'Priya Sharma',
      business: 'Bella Beauty Salon, Delhi',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: "I was amazed at how quickly they delivered! Got my website in just 3 days and it looks absolutely stunning. My clients love the easy booking through WhatsApp. I've seen a 40% increase in appointments since the website went live. Highly recommended!",
    },
    {
      name: 'Amit Patel',
      business: 'Spice Route Restaurant, Bangalore',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: "Professional work at an affordable price! The website perfectly showcases our menu and ambiance. Google Maps integration helps customers find us easily. We're getting more walk-ins and online orders now. The support has been excellent too!",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our
            <span className="text-red-600"> Clients Say</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what business owners say about working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-red-600 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl relative"
            >
              <div className="absolute top-6 right-6 text-red-600/20 group-hover:text-red-600/30 transition-colors duration-300">
                <Quote size={48} />
              </div>

              <div className="flex items-center gap-4 mb-6 relative z-10">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-red-600"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.business}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-500 fill-yellow-500" size={18} />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed italic">"{testimonial.text}"</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-red-600/10 via-red-600/5 to-red-600/10 border border-red-600/20 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Grow Your Business Online?
              </h3>
              <p className="text-gray-300 text-lg">
                Join hundreds of satisfied local business owners who've transformed their online presence with RapidSite Studio.
              </p>
            </div>
            <div className="text-center md:text-right">
              <a
                href="#contact"
                className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-600/50"
              >
                Start Your Success Story
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
