import React from 'react';
import './home.css';

import heroImg from '/src/assets/logo1.png'; 

function Home() {
  return (
    <div className="home-container">
      
            <header 
        className="hero-section" 
        style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${heroImg})` }}
      >
        <div className="hero-content">
          <p className="sub-title">Welcome to Naturally Nomadic Travel</p>
          <h1 className="main-title">THE WORLD IS WAITING</h1>
          <a href="#services" className="btn-explore">EXPLORE TRIPS</a>
        </div>
      </header>

      
      <section id="services" className="services-section">
        <h2 className="section-title">Our Specialties</h2>
        
        <div className="services-container">
          <div class="card-container">
          
          <div className="service-card card-1">
            <div className="card-overlay">
              <h3>OUTWARD BOUND</h3>
            </div>
          </div>

        
          <div className="service-card card-2">
            <div className="card-overlay">
              <h3>CULTURE CURIOUS</h3>
            </div>
          </div>

       
          <div className="service-card card-3">
            <div className="card-overlay">
              <h3>RELAX, RELATE, RELEASE</h3>
            </div>
          </div>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;