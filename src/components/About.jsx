import aboutImage from "../assets/banners/about.png";

function About() {
  return (
    <section id="about" className="about-section">

      <div className="about-container">

        <div className="about-image">
          <img
            src={aboutImage}
            alt="InspireBliss Events"
            loading="lazy"
          />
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