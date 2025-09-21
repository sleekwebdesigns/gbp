import React from 'react';
import { MapPin, Users, TrendingUp, Star } from 'lucide-react';
import { businessInfo, localKeywords } from '../data/businessInfo';

interface LocalSEOContentProps {
  pageType?: 'homepage' | 'services' | 'contact';
}

const LocalSEOContent: React.FC<LocalSEOContentProps> = ({ pageType = 'homepage' }) => {
  const localStats = [
    {
      icon: MapPin,
      stat: "5 Boroughs",
      description: "Serving all NYC boroughs with local SEO expertise",
      areas: ["Brooklyn", "Manhattan", "Queens", "Bronx", "Staten Island"]
    },
    {
      icon: Users,
      stat: "500+",
      description: "Brooklyn businesses optimized for local search",
      highlight: "Local market expertise"
    },
    {
      icon: TrendingUp,
      stat: "300%",
      description: "Average local visibility increase for NYC clients",
      highlight: "Proven NYC results"
    },
    {
      icon: Star,
      stat: "4.9/5",
      description: "Average rating from Brooklyn business owners",
      highlight: "Local reputation"
    }
  ];

  const brooklynNeighborhoods = [
    "Park Slope", "Williamsburg", "DUMBO", "Brooklyn Heights", "Prospect Heights",
    "Crown Heights", "Flatbush", "Bay Ridge", "Sunset Park", "Red Hook",
    "Carroll Gardens", "Cobble Hill", "Fort Greene", "Bed-Stuy", "Bushwick"
  ];

  const nycBoroughs = [
    {
      name: "Brooklyn",
      description: "Our home base - deep expertise in Brooklyn's diverse business landscape",
      specialties: ["Local restaurants", "Professional services", "Retail stores", "Healthcare"]
    },
    {
      name: "Manhattan", 
      description: "Competitive market expertise for NYC's business hub",
      specialties: ["Corporate services", "Restaurants", "Retail", "Professional firms"]
    },
    {
      name: "Queens",
      description: "Multi-cultural market optimization strategies",
      specialties: ["Diverse communities", "Local services", "Restaurants", "Healthcare"]
    },
    {
      name: "Bronx",
      description: "Growing market opportunities with targeted local SEO",
      specialties: ["Local businesses", "Healthcare", "Services", "Retail"]
    },
    {
      name: "Staten Island",
      description: "Suburban market focus with community-based strategies", 
      specialties: ["Local services", "Healthcare", "Restaurants", "Retail"]
    }
  ];

  if (pageType === 'homepage') {
    return (
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Brooklyn's Premier Google Business Profile Optimization Experts
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Based in Brooklyn, NY, we specialize in helping local businesses across all five NYC boroughs 
              dominate their local search results and attract more customers from their community.
            </p>
          </div>

          {/* Local Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {localStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm border text-center">
                  <Icon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.stat}</div>
                  <p className="text-gray-600 text-sm mb-2">{stat.description}</p>
                  {stat.highlight && (
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {stat.highlight}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Service Areas */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Serving All NYC Boroughs with Local SEO Expertise
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {nycBoroughs.slice(0, 3).map((borough, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{borough.name}</h4>
                  <p className="text-gray-600 text-sm mb-3">{borough.description}</p>
                  <div className="space-y-1">
                    {borough.specialties.map((specialty, sIndex) => (
                      <span key={sIndex} className="inline-block text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded mr-2 mb-1">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (pageType === 'services') {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Local SEO Services Across New York City
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From our Brooklyn headquarters, we provide comprehensive Google Business Profile 
              optimization services to businesses throughout all five NYC boroughs.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Why Choose a Brooklyn-Based Local SEO Expert?
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Local Market Knowledge</h4>
                    <p className="text-gray-600">Deep understanding of NYC's unique business landscape and local search behaviors.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Users className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Community Connections</h4>
                    <p className="text-gray-600">Established relationships with local directories, chambers, and business networks.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <TrendingUp className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Proven NYC Results</h4>
                    <p className="text-gray-600">Track record of success helping NYC businesses dominate local search results.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h4 className="text-xl font-bold text-gray-900 mb-6">Brooklyn Neighborhoods We Serve</h4>
              <div className="grid grid-cols-3 gap-2">
                {brooklynNeighborhoods.map((neighborhood, index) => (
                  <span key={index} className="text-sm bg-white text-gray-700 px-3 py-2 rounded-lg text-center">
                    {neighborhood}
                  </span>
                ))}
              </div>
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  <strong>Plus all other NYC boroughs:</strong> Manhattan, Queens, Bronx, Staten Island
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Contact page variant
  return (
    <section className="py-12 bg-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          Visit Our Brooklyn Office or Meet Online
        </h3>
        <p className="text-gray-600 mb-6">
          Located in the heart of Brooklyn, we serve businesses throughout New York City. 
          Most consultations are conducted online for your convenience, with in-person meetings available by appointment.
        </p>
        <div className="bg-white rounded-lg p-6 inline-block">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <MapPin className="h-5 w-5 text-blue-600" />
            <span className="font-semibold text-gray-900">{businessInfo.address.full}</span>
          </div>
          <p className="text-sm text-gray-600">
            Convenient to Prospect Heights, Crown Heights, and Park Slope
          </p>
        </div>
      </div>
    </section>
  );
};

export default LocalSEOContent;