import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      business: "Downtown Dental Clinic",
      rating: 5,
      text: "Our local rankings improved dramatically within 3 months. We went from page 2 to consistently ranking in the top 3 local results. Patient inquiries increased by 200%!",
      location: "Seattle, WA"
    },
    {
      name: "Mike Rodriguez",
      business: "Rodriguez Plumbing Services",
      rating: 5,
      text: "The NAP consistency audit alone was worth the investment. They found 47 incorrect listings and fixed them all. Now we're the #1 plumber in our area.",
      location: "Austin, TX"
    },
    {
      name: "Lisa Chen",
      business: "Chen's Fine Dining",
      rating: 5,
      text: "Their review management system helped us go from 3.2 to 4.8 stars. More importantly, we're now visible in 'near me' searches and bookings have doubled.",
      location: "San Francisco, CA"
    },
    {
      name: "David Thompson",
      business: "Thompson Law Firm",
      rating: 5,
      text: "Professional service with measurable results. Our Google Business Profile now generates 60% of our new client leads. Best marketing investment we've made.",
      location: "Denver, CO"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real businesses, real results. See how our GBP optimization has transformed 
            local search performance for companies just like yours.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-sm border p-8 relative">
              <div className="absolute top-6 right-6">
                <Quote className="h-8 w-8 text-blue-200" />
              </div>
              
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center space-x-4">
                <div className="bg-blue-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.business}</p>
                  <p className="text-gray-500 text-sm">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-white px-6 py-3 rounded-full shadow-sm border">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
              ))}
            </div>
            <span className="text-gray-700 font-semibold">4.9/5 average rating</span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-500">Based on 500+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;