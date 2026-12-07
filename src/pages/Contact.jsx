import { useRef } from "react";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaInstagram,
  FaMapMarkerAlt,
  FaFacebookF,
} from "react-icons/fa";

import contact from "../data/contact";
import { gsap, useGSAP, runWithMotion, revealHeading, revealCards } from "../lib/gsap";

function Contact() {
  const contactRef = useRef(null);

  useGSAP(
    () => {
      runWithMotion(() => {
        revealHeading(".contact-heading > *", ".contact-heading");
        revealCards(".contact-card", ".contact-grid", {
          y: 38,
          scale: 0.95,
          stagger: 0.08,
          start: "top 84%",
        });

        if (contactRef.current?.querySelector(".contact-cta")) {
          gsap.from(".contact-cta", {
            y: 24,
            scale: 0.94,
            opacity: 0,
            duration: 0.65,
            ease: "back.out(1.4)",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".contact-cta",
              start: "top 92%",
              once: true,
            },
          });
        }
      });
    },
    { scope: contactRef }
  );

  const contactItems = [
    {
      icon: <FaPhoneAlt />,
      title: "Call Us",
      text: contact.phone,
      link: /\d{10}/.test(contact.phone.replace(/\D/g, ""))
        ? `tel:${contact.phone.replace(/\s/g, "")}`
        : null,
    },
    {
      icon: <FaWhatsapp />,
      title: "WhatsApp",
      text: "Chat with our team",
      link: contact.whatsapp
        ? `https://wa.me/${contact.whatsapp}`
        : null,
    },
    {
      icon: <FaEnvelope />,
      title: "Email Us",
      text: contact.email || "Business email coming soon",
      link: contact.email
        ? `mailto:${contact.email}`
        : null,
    },
    {
      icon: <FaInstagram />,
      title: "Instagram",
      text: "Follow our journey",
      link: contact.instagram,
    },
    {
      icon: <FaFacebookF />,
      title: "Facebook",
      text: "Connect with us",
      link: contact.facebook,
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Visit Our Office",
      text: contact.address,
      link: null,
    },
  ];

  return (
    <section ref={contactRef} id="contact" className="contact-section">

      <div className="contact-container">

        <div className="contact-heading">

          <p className="section-label">
            LET'S CONNECT
          </p>

          <h2>
            Let's Create Something
            <span> Extraordinary.</span>
          </h2>

          <p>
            Have an event in mind? Connect with our team
            and let's bring your vision to life.
          </p>

        </div>

        <div className="contact-grid">

          {contactItems.map((item) => (

            <article
              className="contact-card"
              key={item.title}
            >

              <div className="contact-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.text}</p>

              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Connect Now →
                </a>
              )}

            </article>

          ))}

        </div>

        {contact.whatsapp && (
          <a
            className="contact-cta"
            href={`https://wa.me/${contact.whatsapp}?text=Hello%2C%20I%20want%20to%20plan%20an%20event.`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp />
            Plan Your Next Event
          </a>
        )}

      </div>

    </section>
  );
}

export default Contact;