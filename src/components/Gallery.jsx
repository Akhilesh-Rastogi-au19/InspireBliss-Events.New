import { useState, useEffect, useRef } from "react";
import { FaArrowRight, FaImages } from "react-icons/fa";
import events from "../data/events";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  runWithMotion,
  revealHeading,
} from "../lib/gsap";

function Gallery() {
  const [selectedCategory, setSelectedCategory] =
    useState("All Events");

  const [selectedEvent, setSelectedEvent] =
    useState(null);

  const galleryRef = useRef(null);
  const hasFilteredRef = useRef(false);

  // Close modal on Escape key
  useEffect(() => {
    if (!selectedEvent) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedEvent(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedEvent]);

  // Initial ScrollTrigger animations for heading and filter buttons
  useGSAP(
    () => {
      runWithMotion(() => {
        revealHeading(".gallery-heading > *", ".gallery-heading");

        gsap.from(".filter-btn", {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".gallery-filters",
            start: "top 86%",
            once: true,
          },
        });
      });
    },
    { scope: galleryRef }
  );

  // ScrollTrigger batch reveal on first load, and staggered transition on filter change
  useGSAP(
    () => {
      runWithMotion(() => {
        const cards = gsap.utils.toArray(".event-card");
        if (!cards.length) return;

        if (!hasFilteredRef.current) {
          const triggerY = window.innerHeight * 0.88;
          const visibleCards = cards.filter((card) => {
            const rect = card.getBoundingClientRect();
            return rect.bottom > 0 && rect.top < triggerY;
          });
          const belowFoldCards = cards.filter(
            (card) => card.getBoundingClientRect().top >= triggerY
          );

          if (visibleCards.length) {
            gsap.fromTo(
              visibleCards,
              { y: 30, scale: 0.95, opacity: 0 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.6,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity",
              }
            );
          }

          if (belowFoldCards.length) {
            const revealBatch = (batch) =>
              gsap.to(batch, {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.65,
                stagger: 0.1,
                ease: "power3.out",
                overwrite: true,
                clearProps: "transform,opacity",
              });

            gsap.set(belowFoldCards, { y: 40, scale: 0.94, opacity: 0 });

            ScrollTrigger.batch(belowFoldCards, {
              start: "top 88%",
              once: true,
              onEnter: revealBatch,
              onEnterBack: revealBatch,
            });
          }
        } else {
          gsap.killTweensOf(cards);
          gsap.fromTo(
            cards,
            { y: 26, scale: 0.95, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.45,
              stagger: 0.06,
              ease: "power2.out",
              clearProps: "transform,opacity",
            }
          );

          ScrollTrigger.refresh();
        }
      });
    },
    { scope: galleryRef, dependencies: [selectedCategory], revertOnUpdate: true }
  );

  // Modal reveal animation
  useGSAP(
    () => {
      if (!selectedEvent) return;

      runWithMotion(() => {
        gsap.from(".gallery-modal", {
          opacity: 0,
          duration: 0.25,
          ease: "power2.out",
        });

        gsap.from(".gallery-modal-content", {
          y: 28,
          scale: 0.96,
          opacity: 0,
          duration: 0.35,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".modal-images img", {
          y: 18,
          opacity: 0,
          duration: 0.35,
          stagger: 0.04,
          delay: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: galleryRef, dependencies: [selectedEvent], revertOnUpdate: true }
  );

  const handleCategoryChange = (category) => {
    hasFilteredRef.current = true;
    setSelectedCategory(category);
  };

  // Automatically generate categories
  const categories = [
    "All Events",
    ...new Set(events.map((event) => event.category)),
  ];

  // Filter events
  const filteredEvents =
    selectedCategory === "All Events"
      ? events
      : events.filter(
          (event) => event.category === selectedCategory
        );

  return (
    <section ref={galleryRef} id="gallery" className="gallery-section">
      <div className="gallery-container">

        {/* Gallery Heading */}

        <div className="gallery-heading">
          <p className="section-label">
            OUR PORTFOLIO
          </p>

          <h2>Explore Our Events</h2>

          <p>
            A glimpse of our memorable experiences.
          </p>
        </div>

        {/* Category Filters */}

        <div className="gallery-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${
                selectedCategory === category
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleCategoryChange(category)
              }
            >
              {category}
            </button>
          ))}
        </div>

        {/* Event Cards */}

        <div className="gallery-grid">
          {filteredEvents.map((event) => (
            <article
              className="event-card"
              key={event.id}
            >
              <div className="event-image">

                {event.images.length > 0 ? (
                  <img
                    src={event.images[0]}
                    alt={event.title}
                    loading="lazy"
                  />
                ) : (
                  <p>No images available</p>
                )}

                <span className="photo-count">
                  <FaImages />
                  {event.images.length} Photos
                </span>

              </div>

              <div className="event-content">

                <span className="event-category">
                  {event.category}
                </span>

                <h3>{event.title}</h3>

                <button
                  className="view-gallery-btn"
                  onClick={() =>
                    setSelectedEvent(event)
                  }
                >
                  View Gallery <FaArrowRight />
                </button>

              </div>
            </article>
          ))}
        </div>

        {/* Event Photos Modal */}

        {selectedEvent && (
          <div
            className="gallery-modal"
            onClick={() => setSelectedEvent(null)}
          >
            <div
              className="gallery-modal-content"
              role="dialog"
              aria-modal="true"
              aria-label={selectedEvent.title}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="close-gallery"
                aria-label="Close gallery"
                onClick={() => setSelectedEvent(null)}
              >
                ×
              </button>

              <h2>{selectedEvent.title}</h2>

              <p>
                {selectedEvent.images.length} Photos
              </p>

              <div className="modal-images">
                {selectedEvent.images.map(
                  (image, index) => (
                    <img
                      key={image}
                      src={image}
                      alt={`${selectedEvent.title} ${index + 1}`}
                      loading="lazy"
                    />
                  )
                )}
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default Gallery;