

import React from "react";

function PageLoader() {
  return (
    <div className="city-loader">
      <div className="loader-content">
        <div className="orbit-system">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orbit orbit-three"></div>

          <div className="orbit-core">
            <div className="city-logo">
              <span className="city-arc"></span>
              <h1>CITY</h1>
              <span className="bank-text">BANK</span>
            </div>
          </div>

          <span className="particle particle-one"></span>
          <span className="particle particle-two"></span>
          <span className="particle particle-three"></span>
        </div>

        <div className="loader-caption">
          <span>SECURE BANKING</span>
          <h2>Preparing your experience</h2>

          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>

      <div className="loader-footer">
        <span>POWERED BY CITY BANK</span>
        <span>SECURE · SIMPLE · SEAMLESS</span>
      </div>
    </div>
  );
}

export default PageLoader;
