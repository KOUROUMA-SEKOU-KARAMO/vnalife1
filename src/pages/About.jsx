

import imgAboutHero from '../assets/img/about-hero-img.png';

export  default function About(){
    return (
          <main className="coantiner-about">
             <div className="hero">
                 <img src={imgAboutHero} alt="about hero image " />
             </div>
              <h1>Don'nt squeeze in a sedan when you could relax in a van.</h1>
             <div className="text-container">
                 <p>Our mission is to enliven your road trip with the perfect travel van rental. Our vans are recertified before each trip to ensure your travel plans can go off without a hitch.
                    (Hitch costs extra 😉)</p>
                     <p>Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.</p>
             </div>
             <div className="bottom">
                  <h2>Your destination is waiting. <br></br>Your van is ready. </h2>
                  <button className="about btn">
                        Explore our vans 
                  </button>
             </div>
          </main>
    )
}