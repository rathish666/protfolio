import { Check, Sparkles } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: 'Basic',
      price: '999',
      description: 'Perfect for startups and small businesses',
      features: [
        'Single Page Website',
        'Mobile Responsive Design',
        'WhatsApp Integration',
        'Google Maps Integration',
        'Contact Form',
        'Social Media Links',
        '2-3 Days Delivery',
        'Basic SEO Setup',
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Standard',
      price: '1999',
      description: 'Most popular for growing businesses',
      features: [
        'Up to 5 Pages',
        'Premium Design',
        'Mobile Responsive Design',
        'WhatsApp Integration',
        'Google Maps Integration',
        'Contact Form',
        'Image Gallery',
        'Social Media Links',
        'Advanced SEO',
        '3 Months Free Support',
      ],
      cta: 'Get Started',
      popular: true,
    },
    {
      name: 'Premium',
      price: '2999',
      description: 'Complete solution for established businesses',
      features: [
        'Unlimited Pages',
        'Custom Premium Design',
        'Mobile Responsive Design',
        'WhatsApp Integration',
        'Google Maps Integration',
        'Advanced Contact Forms',
        'Image & Video Gallery',
        'Social Media Integration',
        'Blog Section',
        'Advanced SEO',
        'Performance Optimization',
        '6 Months Free Support',
        'Priority Updates',
      ],
      cta: 'Get Started',
      popular: false,
    },
  ];

  const handleWhatsApp = (plan: string) => {
    window.open(`https://wa.me/1234567890?text=Hi! I'm interested in the ${plan} plan`, '_blank');
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Simple
            <span className="text-red-600"> Pricing</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Affordable packages designed for local businesses. No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border-2 ${
                plan.popular ? 'border-red-600' : 'border-gray-700'
              } p-8 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl ${
                plan.popular ? 'md:-mt-4 md:mb-4' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                  <div className="bg-red-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg">
                    <Sparkles size={16} />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-gray-400 text-2xl">₹</span>
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                </div>
                <p className="text-gray-500 text-sm mt-2">one-time payment</p>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="bg-red-600/20 rounded-full p-1 mt-0.5">
                      <Check className="text-red-600" size={16} />
                    </div>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleWhatsApp(plan.name)}
                className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                  plan.popular
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-red-600/50'
                    : 'bg-white hover:bg-gray-100 text-black'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400 text-sm mb-4">All plans include:</p>
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {['Free Domain Setup', 'Free Hosting Guidance', 'Mobile Responsive', 'Fast Loading Speed'].map(
              (item, index) => (
                <span
                  key={index}
                  className="bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg text-gray-300 text-sm"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
