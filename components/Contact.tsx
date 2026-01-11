import React from 'react';
import Button from './Button';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Info Side */}
          <div className="lg:w-2/5 bg-primary p-12 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-6">Ready to Level Up?</h2>
              <p className="text-slate-300 mb-12">
                Your competition isn't resting, and neither should you. Let's discuss a strategy that dominates your market.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone className="w-6 h-6 text-accent mr-4 mt-1" />
                  <div>
                    <p className="text-sm text-slate-400">Call Us</p>
                    <p className="font-semibold text-lg">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="w-6 h-6 text-accent mr-4 mt-1" />
                  <div>
                    <p className="text-sm text-slate-400">Email Us</p>
                    <p className="font-semibold text-lg">growth@nextlevellocal.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-accent mr-4 mt-1" />
                  <div>
                    <p className="text-sm text-slate-400">Headquarters</p>
                    <p className="font-semibold text-lg">123 Market St, Innovation District</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 lg:mt-0">
               <div className="w-16 h-1 bg-accent mb-4"></div>
               <p className="text-sm font-light text-slate-400">
                 "Marketing is no longer about the stuff that you make, but about the stories you tell."
               </p>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-12">
            <h3 className="text-2xl font-bold text-primary mb-6">Book Your Free Discovery Call</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-secondary mb-2">Business Website</label>
                <input type="url" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition" placeholder="https://" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-secondary mb-2">Biggest Marketing Challenge</label>
                <select className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition text-secondary">
                  <option>Getting more leads</option>
                  <option>Brand awareness</option>
                  <option>Website conversion</option>
                  <option>Social media engagement</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition"></textarea>
              </div>

              <Button variant="accent" fullWidth className="py-4 text-lg">
                Send Request
              </Button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;