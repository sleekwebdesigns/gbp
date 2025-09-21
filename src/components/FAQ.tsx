import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Clock, DollarSign, TrendingUp, Shield, Users } from 'lucide-react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqCategories = [
    {
      title: "General Questions",
      icon: HelpCircle,
      color: "bg-blue-500",
      lightColor: "bg-blue-50",
      questions: [
        {
          question: "What is Google Business Profile (GBP) optimization?",
          answer: "Google Business Profile optimization is the process of enhancing your business listing on Google to improve local search rankings. It involves optimizing your business information, managing reviews, building citations, and implementing strategies to increase visibility in local search results and Google Maps."
        },
        {
          question: "Why is GBP optimization important for my business?",
          answer: "GBP optimization is crucial because 46% of all Google searches are local, and 76% of people who search for something nearby visit a business within 24 hours. A well-optimized GBP can significantly increase your visibility, drive more foot traffic, and boost revenue by helping customers find your business when they need your services."
        },
        {
          question: "What makes your GBP optimization different from others?",
          answer: "Our approach focuses on the four key ranking factors: proximity, relevance, prominence, and engagement. We provide comprehensive NAP consistency audits, advanced citation building, strategic review management, and ongoing optimization. Our proven methodology has helped over 1,500 businesses achieve an average 300% increase in local visibility."
        },
        {
          question: "Do you work with businesses in all industries?",
          answer: "Yes, we work with businesses across all industries including restaurants, healthcare, legal services, home services, retail, automotive, and more. Our strategies are customized based on your specific industry requirements and local competition."
        }
      ]
    },
    {
      title: "Timeline & Results",
      icon: Clock,
      color: "bg-green-500",
      lightColor: "bg-green-50",
      questions: [
        {
          question: "How long does it take to see results from GBP optimization?",
          answer: "Most clients see initial improvements within 30-60 days, with significant results typically visible within 3-6 months. However, timelines can vary based on your current GBP status, competition level, and the extent of optimization needed. We provide monthly reports to track progress."
        },
        {
          question: "What kind of results can I expect?",
          answer: "Our clients typically see a 300% average increase in local visibility, 150% increase in foot traffic, and 40% boost in revenue. Results include higher rankings in local search results, increased Google Maps visibility, more website clicks, phone calls, and direction requests."
        },
        {
          question: "How do you measure success?",
          answer: "We track multiple metrics including local search rankings, Google Maps visibility, profile views, website clicks, phone calls, direction requests, and review ratings. You'll receive detailed monthly reports showing your progress and ROI from our optimization efforts."
        },
        {
          question: "What happens if I don't see results?",
          answer: "We're confident in our proven methodology, which is why we offer a 30-day money-back guarantee. If you're not satisfied with our service within the first month, we'll provide a full refund. However, most clients see positive changes within the first few weeks."
        }
      ]
    },
    {
      title: "Pricing & Plans",
      icon: DollarSign,
      color: "bg-purple-500",
      lightColor: "bg-purple-50",
      questions: [
        {
          question: "Which plan is right for my business?",
          answer: "The Starter plan ($299/month) is perfect for small businesses just getting started with local SEO. The Professional plan ($599/month) is our most popular option for growing businesses needing comprehensive optimization. The Enterprise plan ($999/month) is ideal for established businesses or those with multiple locations."
        },
        {
          question: "Can I upgrade or downgrade my plan?",
          answer: "Absolutely! You can change your plan at any time. Upgrades take effect immediately, while downgrades take effect at your next billing cycle. We'll work with you to ensure a smooth transition and maintain continuity in your optimization efforts."
        },
        {
          question: "Are there any setup fees or hidden costs?",
          answer: "No, there are no setup fees or hidden costs. Our pricing is completely transparent. The monthly fee covers all services included in your chosen plan. Optional add-ons are clearly priced separately and only added with your approval."
        },
        {
          question: "Do you offer custom packages for multiple locations?",
          answer: "Yes, we offer custom packages for businesses with multiple locations. Multi-location optimization requires specialized strategies and management. Contact us for a custom quote based on the number of locations and specific requirements."
        },
        {
          question: "What's included in the free analysis?",
          answer: "Our free analysis includes a complete GBP audit report, competitor analysis, NAP consistency check across major directories, current ranking assessment, and a custom optimization roadmap. This comprehensive analysis typically takes 2-3 business days to complete."
        }
      ]
    },
    {
      title: "Services & Process",
      icon: TrendingUp,
      color: "bg-orange-500",
      lightColor: "bg-orange-50",
      questions: [
        {
          question: "What is NAP consistency and why is it important?",
          answer: "NAP stands for Name, Address, and Phone number. NAP consistency means ensuring your business information is identical across your GBP, website, and all online directories. Inconsistent NAP information confuses search engines and can hurt your local rankings. We audit and correct NAP inconsistencies across 25-100+ directories depending on your plan."
        },
        {
          question: "How do you manage reviews for my business?",
          answer: "Our review management includes setting up automated review request systems, monitoring all review platforms, responding professionally to all reviews (positive and negative), and implementing strategies to encourage more positive reviews. We help improve your overall rating and review volume."
        },
        {
          question: "What are local citations and how do they help?",
          answer: "Local citations are mentions of your business name, address, and phone number on other websites and directories. They act as 'votes of confidence' for your business and help establish prominence in your local market. We build high-quality citations on relevant, authoritative directories to boost your local search rankings."
        },
        {
          question: "Do you create content for Google Posts?",
          answer: "Yes, we create and publish regular Google Posts for your business. These posts can announce sales, events, new products, or share valuable information. Regular posting keeps your GBP active and can improve visibility. The frequency depends on your plan (4-30 posts per month)."
        },
        {
          question: "Will you need access to my Google Business Profile?",
          answer: "Yes, we'll need manager-level access to your Google Business Profile to implement optimizations. We use secure, industry-standard practices and only make changes that align with your approved strategy. You maintain ownership and can revoke access at any time."
        }
      ]
    },
    {
      title: "Technical & Support",
      icon: Shield,
      color: "bg-indigo-500",
      lightColor: "bg-indigo-50",
      questions: [
        {
          question: "Do you guarantee first-page rankings?",
          answer: "While we can't guarantee specific rankings (no legitimate SEO company can), we do guarantee significant improvements in your local search visibility. Our proven methodology has consistently delivered results for over 1,500 businesses, with most clients seeing substantial ranking improvements."
        },
        {
          question: "What if my business gets suspended from Google?",
          answer: "Business suspensions are rare when following Google's guidelines, which we strictly adhere to. If a suspension occurs, we have experience with the reinstatement process and will work diligently to get your listing restored. This support is included in all our plans."
        },
        {
          question: "How often will I receive updates on my progress?",
          answer: "You'll receive monthly performance reports showing your ranking improvements, traffic increases, and other key metrics. Professional and Enterprise clients also receive bi-weekly updates and regular strategy calls to discuss progress and upcoming initiatives."
        },
        {
          question: "What level of support do you provide?",
          answer: "Support levels vary by plan: Starter includes email support, Professional includes phone and email support, and Enterprise includes priority 24/7 support with a dedicated account manager. All clients have access to our knowledge base and regular performance reports."
        },
        {
          question: "Can you help if I don't have a website?",
          answer: "Yes! While having a website helps with local SEO, we can optimize your GBP even without one. However, we do recommend our Website Audit & Optimization add-on or can refer you to trusted web development partners to maximize your local search potential."
        }
      ]
    },
    {
      title: "Getting Started",
      icon: Users,
      color: "bg-teal-500",
      lightColor: "bg-teal-50",
      questions: [
        {
          question: "How do I get started with your services?",
          answer: "Getting started is easy! Simply request your free GBP analysis through our contact form or call us directly. We'll conduct a comprehensive audit of your current GBP and provide a custom optimization roadmap. From there, you can choose the plan that best fits your needs."
        },
        {
          question: "What information do you need from me to get started?",
          answer: "We'll need basic business information including your business name, address, phone number, website URL, and access to your Google Business Profile. We'll also ask about your target keywords, service areas, and main competitors to create a customized strategy."
        },
        {
          question: "How long is the contract commitment?",
          answer: "We offer month-to-month services with no long-term contracts required. However, we recommend a minimum 6-month commitment to see substantial results, as local SEO is a long-term strategy. Annual plans receive a 20% discount."
        },
        {
          question: "Do you work with businesses outside the United States?",
          answer: "Currently, we focus on businesses in the United States, Canada, and the United Kingdom. Our strategies are tailored to these markets' specific search behaviors and directory ecosystems. Contact us to discuss your specific location and requirements."
        }
      ]
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get answers to common questions about our Google Business Profile optimization 
            services, pricing, timelines, and what you can expect from working with us.
          </p>
        </div>

        <div className="space-y-8">
          {faqCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <div key={categoryIndex} className="bg-white rounded-2xl shadow-lg border overflow-hidden">
                <div className={`${category.lightColor} p-6 border-b`}>
                  <div className="flex items-center space-x-3">
                    <div className={`${category.color} p-2 rounded-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
                  </div>
                </div>
                
                <div className="divide-y divide-gray-200">
                  {category.questions.map((faq, faqIndex) => {
                    const globalIndex = categoryIndex * 100 + faqIndex;
                    const isOpen = openItems.includes(globalIndex);
                    
                    return (
                      <div key={faqIndex} className="p-6">
                        <button
                          onClick={() => toggleItem(globalIndex)}
                          className="w-full flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg p-2 -m-2"
                        >
                          <h3 className="text-lg font-semibold text-gray-900 pr-4">
                            {faq.question}
                          </h3>
                          {isOpen ? (
                            <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                          )}
                        </button>
                        
                        {isOpen && (
                          <div className="mt-4 pr-8">
                            <p className="text-gray-700 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-center">
          <h4 className="text-3xl font-bold text-white mb-6">
            Still Have Questions?
          </h4>
          <p className="text-blue-100 mb-8 text-lg max-w-2xl mx-auto">
            Our GBP optimization experts are here to help. Get personalized answers 
            and a free analysis of your current Google Business Profile.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:bg-gray-50 transition-colors font-semibold text-lg">
              Get Free Analysis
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

export default FAQ;