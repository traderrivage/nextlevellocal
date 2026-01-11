import React from 'react';
import { Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      business: "Bloom Boutique",
      quote: "Next Level completely transformed our online presence. We went from invisible to the top of search results in 3 months.",
      image: "https://picsum.photos/100/100?random=10"
    },
    {
      name: "Marcus Thorne",
      business: "Thorne Construction",
      quote: "The ROI on our ad spend has been incredible. They don't just guess; they use data to make every dollar count.",
      image: "https://picsum.photos/100/100?random=11"
    },
    {
      name: "Elena Rodriguez",
      business: "Modern Dental Studio",
      quote: "Finally, an agency that understands local business. Their creative ideas helped us book out our calendar for weeks.",
      image: "https://picsum.photos/100/100?random=12"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading font-bold text-primary mb-4">Trusted by Local Leaders</h2>
          <p className="text-secondary max-w-2xl mx-auto">
            Don't just take our word for it. Here is what business owners in your community are saying.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-light p-8 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center hover:shadow-lg transition-shadow">
              <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full mb-4 object-cover border-2 border-accent" />
              <div className="flex space-x-1 text-highlight mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-secondary italic mb-6">"{t.quote}"</p>
              <div>
                <h4 className="font-bold text-primary">{t.name}</h4>
                <p className="text-sm text-slate-500">{t.business}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;