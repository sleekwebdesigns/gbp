import React from 'react';
import { ExternalLink, Star, MapPin, Phone, Clock, Camera } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';

const GBPIntegration: React.FC = () => {
  const gbpFeatures = [
    {
      icon: Star,
      title: "Review Management",
      description: "Monitor and respond to Google reviews to build trust and improve rankings",
      action: "View Our Reviews",
      link: `https://www.google.com/search?q=${encodeURIComponent(businessInfo.name + ' ' + businessInfo.address.full)}`
    },
    {
      icon: MapPin,
      title: "Get Directions",
      description: "Find us easily with integrated Google Maps directions",
      action: "Get Directions",
      link: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessInfo.address.full)}`
    },
    {
      icon: Phone,
      title: "Call Directly",
      description: "Click to call directly from Google search results",
      action: "Call Now",
      link: `tel:${businessInfo.phone}`
    },
    {
      icon: Clock,
      title: "Business Hours",
      description: "Always up-to-date hours and availability information",
      action: "View Hours",
      hours: businessInfo.hours
    }
  ];

  const gbpOptimizationTips = [
    {
      tip: "Complete Your Profile",
      description: "Fill out every section of your GBP with accurate, keyword-rich information",
      importance: "Critical"
    },
    {
      tip: "Add High-Quality Photos",
      description: "Upload professional photos of your business, team, and services regularly",
      importance: "High"
    },
    {
      tip: "Collect & Respond to Reviews",
      description: "Actively encourage reviews and respond professionally to all feedback",
      importance: "Critical"
    },
    {
      tip: "Post Regular Updates",
      description: "Share news, offers, and updates through Google Posts to stay active",
      importance: "Medium"
    },
    {
      tip: "Use Relevant Categories",
      description: "Select the most accurate primary and secondary business categories",
      importance: "High"
    },
    {
      tip: "Monitor Q&A Section",
      description: "Answer customer questions promptly and accurately",
      importance: "Medium"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Google Business Profile Integration & Optimization
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how we optimize Google Business Profiles by exploring our own optimized listing. 
            These same strategies can transform your local search presence.
          </p>
        </div>

        {/* GBP Features Demo */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {gbpFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div className="bg-blue-100 p-3 rounded-xl w-fit mb-4">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                
                {feature.link && (
                  <a
                    href={feature.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    <span>{feature.action}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                
                {feature.hours && (
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Mon-Fri:</span>
                      <span className="text-gray-900">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Saturday:</span>
                      <span className="text-gray-900">10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sunday:</span>
                      <span className="text-gray-900">Closed</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* GBP Optimization Tips */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Essential GBP Optimization Strategies We Implement
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gbpOptimizationTips.map((tip, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-lg font-semibold text-gray-900">{tip.tip}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    tip.importance === 'Critical' ? 'bg-red-100 text-red-800' :
                    tip.importance === 'High' ? 'bg-orange-100 text-orange-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {tip.importance}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h4 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Optimize Your Google Business Profile?
          </h4>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Let us apply these same proven strategies to your business. Get a free analysis 
            of your current GBP and discover optimization opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-colors font-semibold">
              Get Free GBP Analysis
            </button>
            <a
              href={`https://www.google.com/search?q=${encodeURIComponent(businessInfo.name + ' ' + businessInfo.address.full)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-300 text-gray-700 px-8 py-4 rounded-xl hover:bg-gray-50 transition-colors font-semibold inline-flex items-center justify-center space-x-2"
            >
              <span>View Our GBP</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GBPIntegration;