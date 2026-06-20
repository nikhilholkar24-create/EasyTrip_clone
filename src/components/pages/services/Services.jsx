import React from 'react';
import './services.css';

const Services = () => {
  return (
    <section className="services-section">
      <div className="services-container">
        <div className="services-header">
          <h2>Our Services</h2>
          <div className="underline"></div>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">✈️</div>
            <h3>Flight & Train Booking</h3>
            <p>Get the best rates for domestic and international travel with 24/7 instant support.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🏨</div>
            <h3>Hotel & Resort Stays</h3>
            <p>From budget-friendly stays to luxury 5-star resorts, find your perfect accommodation.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🚗</div>
            <h3>Car & Bus Rentals</h3>
            <p>Safe, comfortable, and reliable vehicles with experienced drivers for all your road trips.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🌍</div>
            <h3>Customized Tour Packages</h3>
            <p>Tailor-made holiday packages designed specifically according to your budget and choice.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🗺️</div>
            <h3>Guided & Group Tours</h3>
            <p>Explore new destinations safely with our expert local tour guides and fun groups.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🛂</div>
            <h3>Visa & Passport Assistance</h3>
            <p>Hassle-free documentation and expert guidance for all international travel needs.</p>
          </div>
        </div>

        <div className="services-cta">
          <h3>Ready to plan your next adventure?</h3>
          <button className="cta-btn">Contact Us</button>
        </div>
      </div>
    </section>
  );
};

export default Services;