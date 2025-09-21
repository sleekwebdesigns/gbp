import React from 'react';
import { Shield, Camera, FileText, Star, MessageSquare, Link, Globe, BarChart3 } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Shield,
      title: "NAP Consistency Audit",
      description: "Ensure your Name, Address, and Phone number are identical across all platforms for maximum credibility and ranking power.",
      features: ["Complete directory audit", "Inconsistency identification", "Bulk correction service"]
    },
    {
      icon: Camera,
      title: "High-Quality Media Optimization",
      description: "Professional photo and video optimization to make your listing more appealing and increase customer engagement.",
      features: ["Image optimization", "Video content strategy", "Visual branding consistency"]
    },
    {
      icon: FileText,
      title: "Content & Keyword Integration",
      description: "Strategic keyword placement in business descriptions, posts, and updates to match user search intent perfectly.",
      features: ["Keyword research", "Content optimization", "Search intent analysis"]
    },
    {
      icon: Star,
      title: "Review Management",
      description: "Comprehensive review acquisition and management system to build trust and improve local rankings.",
      features: ["Review generation campaigns", "Response management", "Reputation monitoring"]
    },
    {
      icon: MessageSquare,
      title: "Google Posts & Updates",
      description: "Regular content publishing to keep your listing active and visible in local search results.",
      features: ["Content calendar creation", "Regular posting schedule", "Promotional campaigns"]
    },
    {
      icon: Link,
      title: "Local Citation Building",
      description: "Build authoritative presence across relevant local directories and websites to boost prominence signals.",
      features: ["Directory submissions", "Citation cleanup", "Local link building"]
    },
    {
      icon: Globe,
      title: "Localized Content Creation",
      description: "Create location-specific content that demonstrates relevance to local searches and community engagement.",
      features: ["Local content strategy", "Community engagement", "Geographic optimization"]
    },
    {
      icon: BarChart3,
      title: "Performance Monitoring",
      description: "Comprehensive tracking and reporting of your local search performance with actionable insights.",
      features: ["Ranking tracking", "Traffic analysis", "ROI reporting"]
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Comprehensive GBP Optimization Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From NAP consistency to advanced local SEO strategies, we provide end-to-end 
            solutions to maximize your Google Business Profile performance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-sm border hover:shadow-lg transition-shadow p-8">
                <div className="bg-blue-50 p-3 rounded-xl w-fit mb-6">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;