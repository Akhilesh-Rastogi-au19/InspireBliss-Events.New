import { useRef } from "react";
import aboutImage from "../assets/banners/about.png";
import { gsap, useGSAP, runWithMotion, revealHeading } from "../lib/gsap";

function About() {
  const aboutRef = useRef(null);

  useGSAP(
    () => {
      runWithMotion(() => {
        gsap.fromTo(
          ".about-image-frame",
          { clipPath: "inset(0 100% 0 0)", opacity: 0 },
          {
            clipPath: "inset(0 0% 0 0)",
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
            scrollTrigger: {
              trigger: ".about-image",
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".about-image-frame img",
          { scale: 1.12, yPercent: -6 },
          {
            scale: 1.12,
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: aboutRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        revealHeading(".about-content > *", ".about-content", {
          y: 30,
          stagger: 0.1,
          start: "top 82%",
        });
      });
    },
    { scope: aboutRef }
  );

  return (
    <section ref={aboutRef} id="about" className="about-section">

      <div className="about-container">

        <div className="about-image">
          <div className="about-image-frame">
            <img
              src={aboutImage}
              alt="InspireBliss Events"
              loading="lazy"
            />
          </div>
        </div>

        <div className="about-content">

          <p className="section-label">
            ABOUT INSPIREBLISS EVENTS
          </p>

          <h2>
            We Create Events That
            <span> Leave a Lasting Impression.</span>
          </h2>

          <p className="about-description">
            InspireBliss Events is an event management
            company dedicated to creating exceptional
            experiences through creativity, innovation
            and professional execution.
          </p>

          <p className="about-description">
            From corporate events and sports experiences
            to live entertainment and brand activations,
            we transform ideas into memorable moments.
          </p>

          <a href="#services" className="about-btn">
            Explore Our Services →
          </a>

        </div>

      </div>

    </section>
  );
}

export default About;