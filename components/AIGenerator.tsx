import React, { useState } from 'react';
import { generateMarketingIdeas, MarketingIdea } from '../services/geminiService';
import Button from './Button';
import { Sparkles, Lightbulb, Loader2 } from 'lucide-react';

const AIGenerator: React.FC = () => {
  const [businessType, setBusinessType] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState<MarketingIdea[] | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessType || !location) return;

    setLoading(true);
    setIdeas(null);
    try {
      const results = await generateMarketingIdeas(businessType, location);
      setIdeas(results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-tool" className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-800/30 -skew-x-12 transform translate-x-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <div className="flex items-center space-x-2 text-highlight mb-4">
              <Sparkles className="w-6 h-6 animate-pulse" />
              <span className="font-bold text-lg">AI-Powered Strategy Demo</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Need Ideas Fast? <br/> Ask Our AI.
            </h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              Experience a taste of modern marketing. Enter your business details below, and our Gemini-powered engine will instantly generate three custom campaign concepts for you—completely free.
            </p>
            
            <form onSubmit={handleGenerate} className="space-y-4 bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
              <div>
                <label htmlFor="business" className="block text-sm font-medium text-slate-300 mb-1">Business Type</label>
                <input
                  id="business"
                  type="text"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  placeholder="e.g. Coffee Shop, Plumber, Boutique"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-slate-300 mb-1">City/Area</label>
                <input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Austin, TX"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <Button type="submit" variant="accent" fullWidth disabled={loading || !businessType || !location} className="mt-4">
                {loading ? <span className="flex items-center"><Loader2 className="animate-spin mr-2"/> Generating...</span> : 'Generate Strategies'}
              </Button>
            </form>
          </div>

          <div className="flex flex-col justify-center">
            {ideas ? (
              <div className="space-y-6 animate-fade-in-up">
                <h3 className="text-2xl font-bold text-white mb-2">Your Custom Strategies:</h3>
                {ideas.map((idea, idx) => (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-bold text-accent flex items-center">
                        <Lightbulb className="w-5 h-5 mr-2" /> {idea.title}
                      </h4>
                      <span className={`text-xs px-2 py-1 rounded border ${idea.difficulty === 'Easy' ? 'border-green-500 text-green-400' : 'border-yellow-500 text-yellow-400'}`}>
                        {idea.difficulty}
                      </span>
                    </div>
                    <p className="text-slate-300 text-sm mb-3">{idea.description}</p>
                    <div className="flex items-center text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Expected Impact: <span className="ml-2 text-white">{idea.impact}</span>
                    </div>
                  </div>
                ))}
                <div className="mt-6 text-center">
                  <p className="text-sm text-slate-400 mb-4">Want us to execute these for you?</p>
                  <Button variant="primary" onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}>
                    Book a Free Consultation
                  </Button>
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[400px] border-2 border-dashed border-slate-700 rounded-2xl flex flex-col items-center justify-center text-slate-500 p-8 text-center">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                  <Sparkles className="w-10 h-10 text-slate-600" />
                </div>
                <p className="text-lg font-medium">Results will appear here</p>
                <p className="text-sm">Enter your business details to unlock AI-driven insights.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIGenerator;