import React from 'react';
import { businessInfo } from '../data/businessInfo';

interface StructuredDataProps {
  pageType?: 'homepage' | 'services' | 'contact' | 'faq';
  additionalData?: any;
}

const StructuredData: React.FC<StructuredDataProps> = ({ pageType = 'homepage', additionalData }) => {
  // Local Business Schema
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${businessInfo.website}#business`,
    "name": businessInfo.name,
    "legalName": businessInfo.legalName,
    "description": businessInfo.description,
    "url": businessInfo.website,
    "telephone": businessInfo.phone,
    "email": businessInfo.email,
    "foundingDate": businessInfo.foundingDate,
    "priceRange": businessInfo.priceRange,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": businessInfo.address.streetAddress,
      "addressLocality": businessInfo.address.addressLocality,
      "addressRegion": businessInfo.address.addressRegion,
      "postalCode": businessInfo.address.postalCode,
      "addressCountry": businessInfo.address.addressCountry
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": businessInfo.coordinates.latitude,
      "longitude": businessInfo.coordinates.longitude
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification", 
        "dayOfWeek": "Saturday",
        "opens": "10:00",
        "closes": "16:00"
      }
    ],
    "areaServed": businessInfo.serviceArea.map(area => ({
      "@type": "City",
      "name": area
    })),
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Local SEO Services",
      "itemListElement": businessInfo.services.map((service, index) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": service
        }
      }))
    },
    "sameAs": [
      businessInfo.socialMedia.facebook,
      businessInfo.socialMedia.linkedin,
      businessInfo.socialMedia.twitter
    ]
  };

  // Professional Service Schema
  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${businessInfo.website}#service`,
    "name": businessInfo.name,
    "description": businessInfo.description,
    "provider": {
      "@id": `${businessInfo.website}#business`
    },
    "areaServed": businessInfo.serviceArea,
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Google Business Profile Optimization Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Google Business Profile Optimization",
            "description": "Complete GBP setup and optimization for local search visibility"
          },
          "priceSpecification": {
            "@type": "PriceSpecification",
            "price": "299",
            "priceCurrency": "USD",
            "billingIncrement": "monthly"
          }
        },
        {
          "@type": "Offer", 
          "itemOffered": {
            "@type": "Service",
            "name": "Local SEO Services",
            "description": "Comprehensive local search optimization and citation building"
          },
          "priceSpecification": {
            "@type": "PriceSpecification",
            "price": "599", 
            "priceCurrency": "USD",
            "billingIncrement": "monthly"
          }
        }
      ]
    }
  };

  // Organization Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${businessInfo.website}#organization`,
    "name": businessInfo.name,
    "legalName": businessInfo.legalName,
    "url": businessInfo.website,
    "logo": `${businessInfo.website}/logo.png`,
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": businessInfo.phone,
      "contactType": "customer service",
      "email": businessInfo.email,
      "availableLanguage": "English"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": businessInfo.address.streetAddress,
      "addressLocality": businessInfo.address.addressLocality,
      "addressRegion": businessInfo.address.addressRegion,
      "postalCode": businessInfo.address.postalCode,
      "addressCountry": businessInfo.address.addressCountry
    },
    "sameAs": [
      businessInfo.socialMedia.facebook,
      businessInfo.socialMedia.linkedin,
      businessInfo.socialMedia.twitter
    ]
  };

  // Website Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${businessInfo.website}#website`,
    "url": businessInfo.website,
    "name": `${businessInfo.name} - Local SEO & GBP Optimization`,
    "description": businessInfo.description,
    "publisher": {
      "@id": `${businessInfo.website}#organization`
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${businessInfo.website}/search?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  // FAQ Schema for FAQ page
  const faqSchema = pageType === 'faq' ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Google Business Profile optimization?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Google Business Profile optimization is the process of enhancing your business listing on Google to improve local search rankings. It involves optimizing your business information, managing reviews, building citations, and implementing strategies to increase visibility in local search results and Google Maps."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to see results from GBP optimization?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most clients see initial improvements within 30-60 days, with significant results typically visible within 3-6 months. However, timelines can vary based on your current GBP status, competition level, and the extent of optimization needed."
        }
      },
      {
        "@type": "Question",
        "name": "What kind of results can I expect from local SEO?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our clients typically see a 300% average increase in local visibility, 150% increase in foot traffic, and 40% boost in revenue. Results include higher rankings in local search results, increased Google Maps visibility, more website clicks, phone calls, and direction requests."
        }
      }
    ]
  } : null;

  // Service Schema for services page
  const servicePageSchema = pageType === 'services' ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Google Business Profile Optimization Services",
    "description": "Complete GBP optimization services including NAP consistency, review management, local citations, and local SEO strategies for Brooklyn businesses.",
    "provider": {
      "@id": `${businessInfo.website}#business`
    },
    "areaServed": businessInfo.serviceArea,
    "offers": [
      {
        "@type": "Offer",
        "name": "Local Starter Package",
        "description": "Perfect for small businesses getting started with local SEO",
        "price": "299",
        "priceCurrency": "USD",
        "billingIncrement": "monthly"
      },
      {
        "@type": "Offer",
        "name": "Growth Professional Package", 
        "description": "Comprehensive solution for growing businesses",
        "price": "599",
        "priceCurrency": "USD",
        "billingIncrement": "monthly"
      },
      {
        "@type": "Offer",
        "name": "Enterprise Domination Package",
        "description": "Full-service solution for market leaders",
        "price": "999",
        "priceCurrency": "USD", 
        "billingIncrement": "monthly"
      }
    ]
  } : null;

  // Combine all schemas
  const schemas = [
    localBusinessSchema,
    professionalServiceSchema,
    organizationSchema,
    websiteSchema,
    ...(faqSchema ? [faqSchema] : []),
    ...(servicePageSchema ? [servicePageSchema] : []),
    ...(additionalData ? [additionalData] : [])
  ].filter(Boolean);

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema, null, 2)
          }}
        />
      ))}
    </>
  );
};

export default StructuredData;