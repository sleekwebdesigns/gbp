import React from 'react';
import { TrendingUp, Users, DollarSign, Clock, Shield, Target } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Increased Visibility",
      description: "Appear in top local search results and attract more potential customers to your business.",
      stat: "300% average increase in local visibility"
    },
    {
      icon: Users,
      title: "More Customer Traffic",
      description: "Drive qualified leads directly to your business with optimized local search presence.",
      stat: "150% increase in foot traffic"
    },
    {
      icon: DollarSign,
      title: "Higher Revenue",
      description: "Convert increased visibility into actual sales and business growth.",
      stat: "Average 40% revenue boost"
    },
    {
      icon: Clock,
      title: "24/7 Marketing",
      description: "Your optimized GBP works around the clock to attract customers even when you're closed.",
      stat: "Round-the-clock lead generation"
    },
    {
      icon: Shield,
      title: "Brand Credibility",
      description: "Build trust and authority in your local market through consistent online presence.",
      stat: "95% improvement in brand trust"
    },
    {
      icon: Target,
      title: "Competitive Advantage",
      description: "Outrank competitors in local search and capture their potential customers.",
      stat: "Beat 80% of local competition"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Why Choose Our GBP Optimization?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our proven strategies deliver measurable results that directly impact your bottom line 
            and establish your business as the local market leader.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="text-center group hover:transform hover:-translate-y-1 transition-all duration-300">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl mb-6 group-hover:from-blue-100 group-hover:to-indigo-100 transition-colors">
                  <Icon className="h-12 w-12 text-blue-600 mx-auto" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{benefit.description}</p>
                
                <div className="bg-gray-50 px-4 py-2 rounded-full inline-block">
                  <span className="text-sm font-semibold text-gray-700">{benefit.stat}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-6">
            Ready to Dominate Local Search?
          </h3>
          <p className="text-blue-100 mb-8 text-lg max-w-2xl mx-auto">
            Join hundreds of businesses that have transformed their local presence with our 
            expert GBP optimization strategies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:bg-gray-50 transition-colors font-semibold text-lg">
              Get Free Analysis
            </button>
            <button className="border border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:bg-opacity-10 transition-colors font-semibold text-lg">
              View Pricing Plans
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;