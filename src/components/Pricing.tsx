import React, { useState } from 'react';
import { Check, X, Star, Zap, Crown, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const plans = [
    {
      name: "Starter",
      icon: Star,
      description: "Perfect for small businesses getting started with local SEO",
      monthlyPrice: 299,
      annualPrice: 2390, // 20% discount
      color: "bg-green-500",
      lightColor: "bg-green-50",
      borderColor: "border-green-200",
      popular: false,
      features: [
        "GBP Profile Setup & Optimization",
        "NAP Consistency Audit (25 directories)",
        "Basic Review Management",
        "Monthly Google Posts (4 posts)",
        "Business Information Optimization",
        "Photo Optimization (up to 10 images)",
        "Monthly Performance Report",
        "Email Support"
      ],
      notIncluded: [
        "Advanced Citation Building",
        "Video Content Creation",
        "Competitor Analysis",
        "Priority Support"
      ]
    },
    {
      name: "Professional",
      icon: Zap,
      description: "Comprehensive solution for growing businesses",
      monthlyPrice: 599,
      annualPrice: 4792, // 20% discount
      color: "bg-blue-500",
      lightColor: "bg-blue-50",
      borderColor: "border-blue-200",
      popular: true,
      features: [
        "Everything in Starter",
        "Advanced Citation Building (50+ directories)",
        "Comprehensive Review Management",
        "Weekly Google Posts (16 posts)",
        "Competitor Analysis & Monitoring",
        "Video Content Optimization",
        "Local Content Strategy",
        "Q&A Management",
        "Bi-weekly Performance Reports",
        "Phone & Email Support"
      ],
      notIncluded: [
        "Dedicated Account Manager",
        "Custom Landing Pages"
      ]
    },
    {
      name: "Enterprise",
      icon: Crown,
      description: "Full-service solution for established businesses",
      monthlyPrice: 999,
      annualPrice: 7992, // 20% discount
      color: "bg-purple-500",
      lightColor: "bg-purple-50",
      borderColor: "border-purple-200",
      popular: false,
      features: [
        "Everything in Professional",
        "Dedicated Account Manager",
        "Premium Citation Building (100+ directories)",
        "Advanced Review Generation Campaigns",
        "Daily Google Posts & Content",
        "Custom Landing Page Creation",
        "Advanced Local Schema Markup",
        "Multi-location Management",
        "Weekly Strategy Calls",
        "Priority Support (24/7)",
        "Custom Reporting Dashboard"
      ],
      notIncluded: []
    }
  ];

  const addOns = [
    {
      name: "Website Audit & Optimization",
      price: 497,
      description: "Complete technical SEO audit and on-page optimization"
    },
    {
      name: "Social Media Integration",
      price: 297,
      description: "Connect and optimize your social media profiles for local search"
    },
    {
      name: "Advanced Analytics Setup",
      price: 197,
      description: "Google Analytics 4 and Search Console configuration with custom dashboards"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Choose Your GBP Optimization Plan
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Transparent pricing with no hidden fees. All plans include our proven methodology 
            to boost your local search rankings and attract more customers.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-12">
            <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  billingCycle === 'annual' ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${billingCycle === 'annual' ? 'text-gray-900' : 'text-gray-500'}`}>
              Annual
            </span>
            <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
              Save 20%
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
            const monthlyPrice = billingCycle === 'annual' ? Math.round(plan.annualPrice / 12) : plan.monthlyPrice;
            
            return (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg ${plan.borderColor} border-2 ${
                  plan.popular ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
                } hover:shadow-xl transition-shadow`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="p-8">
                  <div className={`${plan.lightColor} p-4 rounded-2xl w-fit mb-6`}>
                    <Icon className={`h-8 w-8 text-${plan.color.split('-')[1]}-600`} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold text-gray-900">${monthlyPrice}</span>
                      <span className="text-gray-600 ml-2">/month</span>
                    </div>
                    {billingCycle === 'annual' && (
                      <p className="text-sm text-green-600 mt-1">
                        Billed annually (${price}/year)
                      </p>
                    )}
                  </div>
                  
                  <button className={`w-full ${plan.color} text-white px-6 py-3 rounded-xl hover:opacity-90 transition-opacity font-semibold mb-8`}>
                    Get Started
                  </button>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900">What's included:</h4>
                    <ul className="space-y-3">
                      {plan.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start space-x-3">
                          <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </li>
                      ))}
                      {plan.notIncluded.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start space-x-3">
                          <X className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-400 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add-ons Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Optional Add-ons
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {addOns.map((addon, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <h4 className="font-semibold text-gray-900 mb-2">{addon.name}</h4>
                <p className="text-gray-600 text-sm mb-4">{addon.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">${addon.price}</span>
                  <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                    Add to Plan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Frequently Asked Questions
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">How long does it take to see results?</h4>
              <p className="text-gray-600 text-sm">Most clients see improvements in local rankings within 30-60 days, with significant results typically visible within 3-6 months.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Can I upgrade or downgrade my plan?</h4>
              <p className="text-gray-600 text-sm">Yes, you can change your plan at any time. Changes take effect at the next billing cycle.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Do you offer custom packages?</h4>
              <p className="text-gray-600 text-sm">Absolutely! We can create custom packages for businesses with unique needs or multiple locations.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">What if I'm not satisfied?</h4>
              <p className="text-gray-600 text-sm">We offer a 30-day money-back guarantee. If you're not satisfied with our service, we'll refund your first month.</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-6">
            Ready to Dominate Local Search?
          </h3>
          <p className="text-blue-100 mb-8 text-lg max-w-2xl mx-auto">
            Start with a free GBP analysis to see exactly how we can improve your local rankings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:bg-gray-50 transition-colors font-semibold text-lg flex items-center justify-center space-x-2">
              <span>Get Free Analysis</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="border border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:bg-opacity-10 transition-colors font-semibold text-lg">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;