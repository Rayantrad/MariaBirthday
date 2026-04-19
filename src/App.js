import React from 'react';
import './App.css';

function App() {
  return (
    <div className="canvas">
      {/* Dynamic Floating Elements for "Life" */}
      <div className="bubble" style={{width: '100px', height: '100px', top: '10%', left: '5%', animationDelay: '0s'}}></div>
      <div className="bubble" style={{width: '150px', height: '150px', bottom: '15%', right: '10%', animationDelay: '2s'}}></div>
      <div className="bubble" style={{width: '60px', height: '60px', top: '40%', right: '20%', animationDelay: '4s'}}></div>

      {/* Main Glass Card */}
      <div className="birthday-card">
        
        {/* Left Side - High Impact Image */}
        <div className="photo-side">
          <img 
            src="https://images.unsplash.com/photo-1530103043960-ef38714abb15?q=80&w=2069&auto=format&fit=crop" 
            alt="Vibrant Celebration" 
          />
        </div>

        {/* Right Side - Vibrant Message */}
        <div className="content-side">
          <h1>Happy <br /> <span className="highlight">Birthday!</span></h1>
          
          <p>
            Celebrate today with all the color and joy you bring to life every single day. 
            May your year be as bright and beautiful as this moment!
          </p>

          <button className="cta-button">
            SEE THE SURPRISE ✨
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;