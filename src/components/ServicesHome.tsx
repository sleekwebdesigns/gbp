import React from 'react';
import { 
  MapPin, Search, Trophy, MessageCircle, Shield, Camera, FileText, 
  Star, Link, Globe, BarChart3, CheckCircle, ArrowRight, Clock,
  Users, Target, Zap, Award, TrendingUp, Phone
} from 'lucide-react';

const ServicesHome = () => {
  const coreServices = [
    {
      icon: Shield,
      title: "NAP Consistency Optimization",
      description: "Ensure your Name, Address, and Phone number are identical across all platforms for maximum credibility and ranking power.",
      features: [
        "Complete directory audit (25-100+ directories)",
        "Inconsistency identification and correction",
        "Bulk correction service across all platforms",
        "Ongoing monitoring and maintenance",
        "Citation cleanup and standardization"
      ],
      timeline: "2-4 weeks",
      impact: "Foundation for all local SEO success"
    },
    {
      icon: Star,
      title: "Review Management System",
      description: "Comprehensive review acquisition and management to build trust and improve local rankings.",
      features: [
        "Automated review request campaigns",
        "Professional response management",
        "Reputation monitoring across platforms",
        "Review generation strategies",
        "Crisis management for negative reviews"
      ],
      timeline: "Ongoing",
      impact: "Improve ratings by 1-2 stars average"
    },
    {
      icon: Link,
      title: "Local Citation Building",
      description: "Build authoritative presence across relevant local directories and websites to boost prominence signals.",
      features: [
        "High-quality directory submissions",
        "Industry-specific citations",
        "Local chamber and association listings",
        "Niche directory identification",
        "Citation quality assessment"
      ],
      timeline: "4-8 weeks",
      impact: "300% increase in local authority"
    },
    {
      icon: Camera,
      title: "Media Optimization",
      description: "Professional photo and video optimization to make your listing more appealing and increase engagement.",
      features: [
        "Image optimization and enhancement",
        "Video content strategy development",
        "Visual branding consistency",
        "360° virtual tour setup",
        "Regular media updates"
      ],
      timeline: "1-2 weeks",
      impact: "150% increase in customer engagement"
    }
  ];

  const packages = [
    {
      name: "Local Starter",
      price: "$299",
      period: "/month",
      description: "Perfect for small businesses getting started with local SEO",
      color: "bg-green-500",
      lightColor: "bg-green-50",
      borderColor: "border-green-200",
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
      bestFor: "New businesses, single location, basic optimization needs"
    },
    {
      name: "Growth Professional",
      price: "$599",
      period: "/month",
      description: "Comprehensive solution for growing businesses",
      color: "bg-blue-500",
      lightColor: "bg-blue-50",
      borderColor: "border-blue-200",
      popular: true,
      features: [
        "Everything in Local Starter",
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
      bestFor: "Growing businesses, competitive markets, comprehensive needs"
    },
    {
      name: "Enterprise Domination",
      price: "$999",
      period: "/month",
      description: "Full-service solution for market leaders",
      color: "bg-purple-500",
      lightColor: "bg-purple-50",
      borderColor: "border-purple-200",
      features: [
        "Everything in Growth Professional",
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
      bestFor: "Established businesses, multiple locations, maximum results"
    }
  ];

  const methodology = [
    {
      step: "01",
      title: "Comprehensive Audit",
      description: "We start with a complete analysis of your current GBP status, competitor landscape, and optimization opportunities.",
      icon: Search,
      color: "bg-blue-500"
    },
    {
      step: "02",
      title: "Strategic Planning",
      description: "Develop a customized optimization strategy based on your industry, location, and business goals.",
      icon: Target,
      color: "bg-green-500"
    },
    {
      step: "03",
      title: "Implementation",
      description: "Execute the optimization plan with NAP consistency, citation building, and content optimization.",
      icon: Zap,
      color: "bg-orange-500"
    },
    {
      step: "04",
      title: "Monitoring & Optimization",
      description: "Continuous monitoring, reporting, and optimization to maintain and improve your local search rankings.",
      icon: BarChart3,
      color: "bg-purple-500"
    }
  ];

  const keyFactors = [
    {
      icon: MapPin,
      title: "Proximity Optimization",
      description: "Maximize your visibility for location-based searches",
      strategies: [
        "Service area optimization",
        "Location accuracy enhancement",
        "Geographic targeting refinement",
        "Local keyword integration"
      ]
    },
    {
      icon: Search,
      title: "Relevance Enhancement",
      description: "Ensure perfect alignment with user search intent",
      strategies: [
        "Category optimization",
        "Keyword research and integration",
        "Content relevance improvement",
        "Search intent matching"
      ]
    },
    {
      icon: Trophy,
      title: "Prominence Building",
      description: "Establish authority and recognition in your market",
      strategies: [
        "Local citation building",
        "Authority link acquisition",
        "Brand mention optimization",
        "Community engagement"
      ]
    },
    {
      icon: MessageCircle,
      title: "Engagement Maximization",
      description: "Active customer interaction and profile management",
      strategies: [
        "Review response management",
        "Regular content posting",
        "Customer Q&A management",
        "Social signal optimization"
      ]
    }
  ];

  const results = [
    { metric: "300%", description: "Average increase in local visibility" },
    { metric: "150%", description: "Boost in website traffic from local search" },
    { metric: "40%", description: "Average revenue increase" },
    { metric: "1,500+", description: "Businesses successfully optimized" }
  ];

  const addOns = [
    {
      name: "Website Technical SEO Audit",
      price: "$497",
      description: "Complete technical analysis and optimization recommendations for your website",
      features: ["Site speed optimization", "Mobile responsiveness check", "Schema markup implementation", "Local SEO audit"]
    },
    {
      name: "Social Media Profile Optimization",
      price: "$297",
      description: "Optimize your social media profiles for local search visibility",
      features: ["Profile optimization", "Local keyword integration", "Consistent branding", "Cross-platform linking"]
    },
    {
      name: "Competitor Analysis Report",
      price: "$197",
      description: "In-depth analysis of your top local competitors and their strategies",
      features: ["Competitor GBP analysis", "Keyword gap analysis", "Citation comparison", "Strategy recommendations"]
    },
    {
      name: "Multi-Location Setup",
      price: "$150",
      description: "Per additional location setup and optimization",
      features: ["Individual location optimization", "Centralized management", "Location-specific strategies", "Performance tracking"]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Complete Google Business Profile
              <span className="text-blue-600 block">Optimization Services</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Transform your local search presence with our comprehensive GBP optimization services. 
              We focus on the four key ranking factors - proximity, relevance, prominence, and engagement - 
              to dominate local search results and attract more customers to your business.
            </p>
          </div>

          {/* Results Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {results.map((result, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{result.metric}</div>
                <p className="text-gray-600 text-sm">{result.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-colors text-lg font-semibold mr-4">
              Get Free Analysis
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-4 rounded-xl hover:bg-gray-50 transition-colors text-lg font-semibold">
              View Case Studies
            </button>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our Core GBP Optimization Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive services designed to maximize your Google Business Profile performance 
              and dominate local search results in your market.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {coreServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-xl">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                      
                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                          <ul className="space-y-2">
                            {service.features.map((feature, fIndex) => (
                              <li key={fIndex} className="flex items-start space-x-2">
                                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <div className="bg-white p-4 rounded-lg">
                            <div className="flex items-center space-x-2 mb-2">
                              <Clock className="h-4 w-4 text-gray-500" />
                              <span className="text-sm font-semibold text-gray-900">Timeline:</span>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{service.timeline}</p>
                            <div className="flex items-center space-x-2">
                              <TrendingUp className="h-4 w-4 text-green-500" />
                              <span className="text-sm font-semibold text-gray-900">Impact:</span>
                            </div>
                            <p className="text-sm text-gray-600">{service.impact}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Factors */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              The 4 Pillars of Local Search Success
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our optimization strategy focuses on Google's core ranking factors to ensure 
              maximum visibility and customer acquisition for your business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {keyFactors.map((factor, index) => {
              const Icon = factor.icon;
              return (
                <div key={index} className="bg-white rounded-2xl shadow-sm border p-6 hover:shadow-lg transition-shadow">
                  <div className="bg-blue-50 p-3 rounded-xl w-fit mb-6">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{factor.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{factor.description}</p>
                  
                  <ul className="space-y-2">
                    {factor.strategies.map((strategy, sIndex) => (
                      <li key={sIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-700">{strategy}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Packages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Choose Your Optimization Package
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flexible packages designed to meet businesses at every stage of their local SEO journey. 
              All plans include our proven methodology and dedicated support.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg ${pkg.borderColor} border-2 ${
                  pkg.popular ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
                } hover:shadow-xl transition-shadow`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="p-8">
                  <div className={`${pkg.lightColor} p-4 rounded-2xl w-fit mb-6`}>
                    <Award className={`h-8 w-8 text-${pkg.color.split('-')[1]}-600`} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  <p className="text-gray-600 mb-6">{pkg.description}</p>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold text-gray-900">{pkg.price}</span>
                      <span className="text-gray-600 ml-2">{pkg.period}</span>
                    </div>
                  </div>
                  
                  <button className={`w-full ${pkg.color} text-white px-6 py-3 rounded-xl hover:opacity-90 transition-opacity font-semibold mb-8`}>
                    Get Started
                  </button>
                  
                  <div className="space-y-4 mb-6">
                    <h4 className="font-semibold text-gray-900">What's included:</h4>
                    <ul className="space-y-3">
                      {pkg.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-gray-900 mb-2">Best For:</h5>
                    <p className="text-sm text-gray-600">{pkg.bestFor}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our Proven Optimization Methodology
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach that has delivered results for over 1,500 businesses. 
              Our methodology ensures consistent, measurable improvements in local search rankings.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {methodology.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className={`${step.color} text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold`}>
                    {step.step}
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-sm border">
                    <Icon className="h-8 w-8 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Optional Add-on Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Enhance your optimization package with additional services designed to 
              maximize your local search performance and competitive advantage.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOns.map((addon, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{addon.name}</h3>
                <div className="text-2xl font-bold text-blue-600 mb-3">{addon.price}</div>
                <p className="text-gray-600 text-sm mb-4">{addon.description}</p>
                <ul className="space-y-2 mb-6">
                  {addon.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-xs text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold">
                  Add to Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Dominate Local Search?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Get a free, comprehensive analysis of your Google Business Profile and discover 
            exactly how we can improve your local search rankings and attract more customers.
          </p>
          
          <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md mx-auto">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Free GBP Analysis Includes:</h3>
            <ul className="space-y-3 text-left mb-6">
              <li className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-gray-700">Complete GBP audit report</span>
              </li>
              <li className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-gray-700">Competitor analysis</span>
              </li>
              <li className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-gray-700">Custom optimization roadmap</span>
              </li>
              <li className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-gray-700">ROI projections</span>
              </li>
            </ul>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center space-x-2">
                <span>Get Free Analysis</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button className="flex-1 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors font-semibold flex items-center justify-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>Schedule Call</span>
              </button>
            </div>
            
            <div className="mt-4 text-center">
              <p className="text-sm text-blue-100">
                Most consultations conducted online • Office visits by appointment only
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesHome;