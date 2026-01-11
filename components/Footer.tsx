import React from 'react';
import { Rocket, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="bg-accent text-white p-2 rounded-lg mr-3">
                <Rocket size={24} />
              </div>
              <span className="text-xl font-heading font-bold text-white">NEXT LEVEL</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed mb-6">
              We are a full-service digital marketing agency dedicated to helping local businesses scale through intelligent advertising and creative storytelling.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent transition"><Facebook size={20} /></a>
              <a href="#" className="hover:text-accent transition"><Twitter size={20} /></a>
              <a href="#" className="hover:text-accent transition"><Instagram size={20} /></a>
              <a href="#" className="hover:text-accent transition"><Linkedin size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-accent transition">Paid Advertising</a></li>
              <li><a href="#" className="hover:text-accent transition">SEO Optimization</a></li>
              <li><a href="#" className="hover:text-accent transition">Web Design</a></li>
              <li><a href="#" className="hover:text-accent transition">Content Marketing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-accent transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-accent transition">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Next Level Local Business. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed for Conversion.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;