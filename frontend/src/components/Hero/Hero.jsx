import React from "react";
import "./Hero.css";

import HeroContent from "./HeroContent";
import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";
// import HeroFeatures from "./HeroFeatures";
import { heroData } from "./HeroData";

import heroTeam from "../../assets/images/hero/hero-team.png";

const Hero = () => {
  return (
    <section className="hero" id="home">

      {/* =====================================================
          HERO MAIN CONTENT
      ===================================================== */}

      <div className="hero-container">

        {/* ================= LEFT CONTENT ================= */}

        <div className="hero-left">

          <HeroContent data={heroData} />

          <HeroButtons />

        </div>


        {/* ================= CENTER IMAGE ================= */}

        <div className="hero-visual">

          {/* Orbit decorations */}
          <div className="hero-orbit orbit-outer"></div>

          <div className="hero-orbit orbit-middle"></div>

          <div className="hero-orbit orbit-inner"></div>


          {/* Orbit dots */}

          <span className="orbit-dot dot-one"></span>

          <span className="orbit-dot dot-two"></span>

          <span className="orbit-dot dot-three"></span>

          <span className="orbit-dot dot-four"></span>


          {/* Main circular image */}

          <div className="hero-image-wrapper">

            <img
              src={heroTeam}
              alt="NN IT Solutions Team"
              className="hero-image"
            />

          </div>


          {/* ================= PLACEMENT BADGE ================= */}

          <div className="placement-badge">

            <div className="placement-badge-inner">

              <div className="placement-icon">
                <span>♟</span>
              </div>

              <strong>100%</strong>

              <span>PLACEMENT</span>

              <span>ASSISTANCE</span>

            </div>

          </div>

        </div>


        {/* ================= RIGHT STAT STACK ================= */}

        <div className="hero-right">

          <HeroStats />

        </div>

      </div>


      


      {/* =====================================================
          BACKGROUND DECORATION
      ===================================================== */}

      <div className="hero-bg-circle hero-bg-circle-one"></div>

      <div className="hero-bg-circle hero-bg-circle-two"></div>

      <div className="hero-bg-circle hero-bg-circle-three"></div>


      {/* =====================================================
          BOTTOM BLUE WAVE
      ===================================================== */}

      <div className="hero-bottom-wave">

        <div className="wave-line"></div>

        <div className="wave-dots wave-dots-left"></div>

        <div className="wave-dots wave-dots-right"></div>

      </div>

    </section>
  );
};

export default Hero;