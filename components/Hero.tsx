import React from 'react';
import Button from './Button';
import { TrendingUp, Users, Target } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-primary min-h-[90vh] flex items-center overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-slate-700/30 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-slate-700/30 rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-accent font-medium text-sm mb-4">
              <span className="flex h-2 w-2 relative mr-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Now Accepting New Growth Partners
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-tight">
              Stop Competing. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-400">
                Start Dominating.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 max-w-xl leading-relaxed">
              We turn local businesses into market leaders through data-driven advertising, magnetic branding, and relentless conversion optimization.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button variant="accent" icon onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}>
                Scale My Business
              </Button>
              <Button variant="outline" onClick={() => document.getElementById('online-presence')?.scrollIntoView({behavior: 'smooth'})}>
                Explore Services
              </Button>
            </div>

            <div className="pt-8 flex items-center space-x-8 border-t border-slate-800">
              <div className="flex items-center text-slate-400">
                <TrendingUp className="w-5 h-5 mr-2 text-accent" />
                <span className="text-sm font-semibold">ROI Focused</span>
              </div>
              <div className="flex items-center text-slate-400">
                <Users className="w-5 h-5 mr-2 text-accent" />
                <span className="text-sm font-semibold">Local Experts</span>
              </div>
              <div className="flex items-center text-slate-400">
                <Target className="w-5 h-5 mr-2 text-accent" />
                <span className="text-sm font-semibold">Lead Gen</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
             {/* Creative visual composition */}
             <div className="relative z-10 grid grid-cols-2 gap-4">
                <img 
                  src="https://picsum.photos/400/500?random=1" 
                  alt="Marketing Strategy Meeting" 
                  className="rounded-2xl shadow-2xl shadow-accent/20 transform translate-y-12"
                />
                <img 
                  src="https://picsum.photos/400/500?random=2" 
                  alt="Digital Growth Analytics" 
                  className="rounded-2xl shadow-2xl shadow-purple-500/20 transform -translate-y-8"
                />
             </div>
             {/* Floating Badge */}
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-xl shadow-xl z-20 max-w-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-500 text-sm font-medium">Monthly Growth</span>
                  <span className="text-green-500 font-bold">+127%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-3/4 rounded-full"></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;