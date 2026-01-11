import React from 'react';
import { Bot, MessageSquare, Calendar, Smartphone, CreditCard, Inbox } from 'lucide-react';
import Button from './Button';

const AIProductivity: React.FC = () => {
  return (
    <section id="ai-productivity" className="py-24 bg-primary text-white relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-slate-900 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-highlight text-xs font-bold mb-4 uppercase tracking-wider">
            Future-Proof Your Business
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            AI & Productivity Tools
          </h2>
          <p className="text-slate-300 text-lg">
            Stop losing leads to slow response times. Our suite of automation tools ensures you capture every opportunity, 24/7, without lifting a finger.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Unified Inbox */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-2xl hover:bg-slate-800 transition-colors group">
            <div className="w-12 h-12 bg-purple-500/20 text-purple-400 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Inbox size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Unified Inbox</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Streamline communication. Manage emails, SMS, Facebook Messenger, Instagram DMs, and Google Chats all from one single, easy-to-use dashboard.
            </p>
          </div>

          {/* Missed Call Text Back */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-2xl hover:bg-slate-800 transition-colors group">
            <div className="w-12 h-12 bg-red-500/20 text-red-400 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Smartphone size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Missed Call Text Back</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              62% of calls to small businesses go unanswered. Our system automatically texts back anyone you miss, engaging them instantly so they don't call your competitor.
            </p>
          </div>

          {/* AI Chatbots */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-2xl hover:bg-slate-800 transition-colors group">
            <div className="w-12 h-12 bg-accent/20 text-accent rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Bot size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">AI Web Chat</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Install an intelligent concierge on your website. Answer FAQs, book appointments, and capture leads automatically, day or night.
            </p>
          </div>

          {/* Automated Booking */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-2xl hover:bg-slate-800 transition-colors group">
            <div className="w-12 h-12 bg-green-500/20 text-green-400 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Calendar size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Automated Booking</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Eliminate the back-and-forth. Allow clients to book directly into your calendar based on your real-time availability. Syncs with Google & Outlook.
            </p>
          </div>

          {/* Text to Pay */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-2xl hover:bg-slate-800 transition-colors group">
            <div className="w-12 h-12 bg-yellow-500/20 text-yellow-400 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <CreditCard size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Text-to-Pay</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Get paid faster. Send mobile-friendly invoices via SMS and allow customers to pay instantly with Apple Pay, Google Pay, or credit card.
            </p>
          </div>

           {/* Call To Action Card */}
           <div className="bg-gradient-to-br from-accent to-blue-600 p-8 rounded-2xl flex flex-col justify-center items-center text-center">
            <h3 className="text-xl font-bold mb-3 text-white">Ready to Automate?</h3>
            <p className="text-white/90 text-sm mb-6">
              See how much time you can save with a custom automation audit.
            </p>
            <Button variant="secondary" className="w-full text-sm" onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}>
              Get a Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIProductivity;