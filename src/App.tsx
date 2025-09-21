import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from './components/Header';
import Hero from './components/Hero';
import KeyFactors from './components/KeyFactors';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Benefits from './components/Benefits';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ServicesHome from './components/ServicesHome';
import StructuredData from './components/StructuredData';
import LocalSEOContent from './components/LocalSEOContent';
import GBPIntegration from './components/GBPIntegration';
import { businessInfo } from './data/businessInfo';

const HomePage = () => (
  <>
    <Helmet>
      <title>Google Business Profile Optimization Brooklyn NY | Sleek Web Designs</title>
      <meta name="description" content="Professional Google Business Profile optimization services in Brooklyn, NY. Boost local search rankings with NAP consistency, review management, and local citations. Free GBP analysis available." />
      <meta name="keywords" content="Google Business Profile optimization Brooklyn, Local SEO Brooklyn NY, GBP optimization services Brooklyn, Local search marketing Brooklyn" />
      <link rel="canonical" href={businessInfo.website} />
    </Helmet>
    <StructuredData pageType="homepage" />
    <Hero />
    <LocalSEOContent pageType="homepage" />
    <KeyFactors />
    <div id="services">
      <Services />
    </div>
    <GBPIntegration />
    <div id="pricing">
      <Pricing />
    </div>
    <Benefits />
    <div id="faq">
      <FAQ />
    </div>
    <div id="testimonials">
      <Testimonials />
    </div>
    <div id="contact">
      <Contact />
    </div>
  </>
);

const ServicesPage = () => (
  <>
    <Helmet>
      <title>Complete GBP Optimization Services Brooklyn | Sleek Web Designs</title>
      <meta name="description" content="Comprehensive Google Business Profile optimization services including NAP consistency, review management, local citations, and local SEO strategies for Brooklyn businesses." />
      <meta name="keywords" content="GBP optimization services Brooklyn, Local SEO services Brooklyn NY, Google Business Profile management Brooklyn, Local citation building Brooklyn" />
      <link rel="canonical" href={`${businessInfo.website}/services`} />
    </Helmet>
    <StructuredData pageType="services" />
    <ServicesHome />
    <LocalSEOContent pageType="services" />
  </>
);

const FAQPage = () => (
  <>
    <Helmet>
      <title>GBP Optimization FAQ | Local SEO Questions Brooklyn NY</title>
      <meta name="description" content="Frequently asked questions about Google Business Profile optimization, local SEO services, pricing, and results. Get answers from Brooklyn's local SEO experts." />
      <meta name="keywords" content="GBP optimization FAQ Brooklyn, Local SEO questions Brooklyn NY, Google Business Profile help Brooklyn" />
      <link rel="canonical" href={`${businessInfo.website}/faq`} />
    </Helmet>
    <StructuredData pageType="faq" />
    <FAQ />
  </>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/faq" element={<FAQPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;