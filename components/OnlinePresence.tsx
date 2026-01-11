import React from 'react';
import { Globe, Search, Star, Share2, MapPin, Layout } from 'lucide-react';

const FeatureItem = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="flex items-start p-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="flex-shrink-0 mr-4">
      <div className="w-12 h-12 bg-sky-50 rounded-lg flex items-center justify-center text-accent">
        <Icon size={24} />
      </div>
    </div>
    <div>
      <h4 className="text-lg font-bold text-primary mb-2">{title}</h4>
      <p className="text-secondary text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

const OnlinePresence: React.FC = () => {
  const services = [
    {
      icon: Globe,
      title: "High-Performance Websites",
      description: "We design mobile-first, lightning-fast websites that are optimized to turn visitors into paying customers. No templates, just results."
    },
    {
      icon: Search,
      title: "SEO Dominance",
      description: "Climb the rankings on Google. We optimize your on-page content and technical structure to ensure you're found before your competitors."
    },
    {
      icon: Star,
      title: "Reputation Management",
      description: "Automate review generation and monitoring. Build a 5-star reputation that establishes immediate trust with new prospects."
    },
    {
      icon: Share2,
      title: "Social Media Engagement",
      description: "Stay top-of-mind with consistent, branded content across Facebook, Instagram, and LinkedIn that drives community engagement."
    },
    {
      icon: MapPin,
      title: "Local Listings",
      description: "Ensure your business information is accurate across 70+ directories, boosting your local authority and search visibility."
    },
    {
      icon: Layout,
      title: "Landing Pages & Funnels",
      description: "Campaign-specific landing pages designed for one purpose: conversion. Perfect for paid ad traffic and special offers."
    }
  ];

  return (
    <section id="online-presence" className="py-24 bg-light relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Header Column */}
          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">Comprehensive Solutions</span>
              <h2 className="text-4xl font-heading font-extrabold text-primary mb-6 leading-tight">
                Master Your <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-600">
                  Online Presence
                </span>
              </h2>
              <p className="text-secondary text-lg mb-8">
                Your digital storefront is your most valuable asset. We provide a complete ecosystem of tools and services to ensure you look professional, rank high, and convert traffic.
              </p>
              <div className="hidden lg:block h-1 w-20 bg-accent rounded-full"></div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 gap-6">
              {services.map((service, idx) => (
                <FeatureItem key={idx} {...service} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OnlinePresence;