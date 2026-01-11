import React from 'react';
import { Megaphone, Globe, PenTool, BarChart3, Search, Mail } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => (
  <div className="group bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-2xl hover:border-accent/30 transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden">
    <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-slate-50 rounded-full group-hover:bg-accent/5 transition-colors duration-300"></div>
    <div className="relative z-10">
      <div className="w-14 h-14 bg-blue-50 text-accent rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-heading font-bold text-primary mb-3">{title}</h3>
      <p className="text-secondary leading-relaxed text-sm">{description}</p>
    </div>
  </div>
);

const Services: React.FC = () => {
  const services = [
    {
      icon: <Megaphone size={28} />,
      title: "Paid Advertising",
      description: "Laser-focused campaigns on Google & Meta that turn ad spend into profitable revenue. We stop the scroll and start the sale."
    },
    {
      icon: <Search size={28} />,
      title: "Local SEO",
      description: "Dominate the 'near me' searches. We optimize your GMB and on-site signals to ensure you're the first call customers make."
    },
    {
      icon: <Globe size={28} />,
      title: "High-Converting Websites",
      description: "Forget brochures. We build 24/7 sales machines designed to capture leads, build trust, and close deals automatically."
    },
    {
      icon: <PenTool size={28} />,
      title: "Brand Identity",
      description: "From logos to voice, we craft a cohesive brand identity that projects authority and creates an emotional connection with your market."
    },
    {
      icon: <Mail size={28} />,
      title: "Email & SMS Marketing",
      description: "Nurture your leads and maximize lifetime value with automated retention sequences that keep your audience engaged."
    },
    {
      icon: <BarChart3 size={28} />,
      title: "Analytics & Insights",
      description: "Transparency is key. We track every click and call, providing you with crystal-clear reporting on your ROI."
    }
  ];

  return (
    <section id="services" className="py-24 bg-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent font-semibold tracking-wider uppercase text-sm mb-2">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Everything You Need To Grow. <br/> Nothing You Don't.
          </h3>
          <p className="text-lg text-secondary">
            We've stripped away the fluff to focus purely on services that move the needle. No bookkeeping, no busy work—just aggressive growth strategies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;