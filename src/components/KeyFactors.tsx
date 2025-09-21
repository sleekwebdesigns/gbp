import React from 'react';
import { MapPin, Search, Trophy, MessageCircle } from 'lucide-react';

const KeyFactors = () => {
  const factors = [
    {
      icon: MapPin,
      title: "Proximity",
      description: "Your physical distance from searchers significantly impacts local rankings. We optimize location-based signals to maximize your visibility.",
      color: "bg-green-500",
      lightColor: "bg-green-50",
      features: ["Location accuracy optimization", "Service area expansion", "Geographic targeting"]
    },
    {
      icon: Search,
      title: "Relevance",
      description: "Ensure your GBP listing perfectly matches user search intent through strategic category selection and content optimization.",
      color: "bg-blue-500",
      lightColor: "bg-blue-50",
      features: ["Category optimization", "Keyword integration", "Search intent matching"]
    },
    {
      icon: Trophy,
      title: "Prominence",
      description: "Build authority and recognition in your community through strategic citation building and reputation management.",
      color: "bg-purple-500",
      lightColor: "bg-purple-50",
      features: ["Local citation building", "Authority enhancement", "Brand recognition"]
    },
    {
      icon: MessageCircle,
      title: "Engagement",
      description: "Active customer interaction and regular updates keep your profile fresh and improve search visibility.",
      color: "bg-orange-500",
      lightColor: "bg-orange-50",
      features: ["Review management", "Regular posting", "Customer interaction"]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            The 4 Pillars of Local Search Success
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our proven methodology focuses on the core factors that Google uses to rank 
            local businesses, ensuring maximum visibility and customer acquisition.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {factors.map((factor, index) => {
            const Icon = factor.icon;
            return (
              <div key={index} className="group hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="bg-white rounded-2xl shadow-lg border hover:shadow-xl transition-shadow p-8 h-full">
                  <div className={`${factor.lightColor} p-4 rounded-2xl w-fit mb-6`}>
                    <Icon className={`h-8 w-8 text-${factor.color.split('-')[1]}-600`} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{factor.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{factor.description}</p>
                  
                  <ul className="space-y-2">
                    {factor.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center space-x-2">
                        <div className={`w-2 h-2 ${factor.color} rounded-full`}></div>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KeyFactors;