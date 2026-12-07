import { useState, useEffect } from "react";
import { FaArrowRight, FaImages } from "react-icons/fa";
import AOS from "aos";
import events from "../data/events";

function Gallery() {
  const [selectedCategory, setSelectedCategory] =
    useState("All Events");

  const [selectedEvent, setSelectedEvent] =
    useState(null);

  // Refresh animation when category changes
  useEffect(() => {
    AOS.refreshHard();
  }, [selectedCategory]);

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
    <section id="gallery" className="gallery-section">
      <div className="gallery-container">

        {/* Gallery Heading */}

        <div
          className="gallery-heading"
          data-aos="fade-up"
        >
          <p className="section-label">
            OUR PORTFOLIO
          </p>

          <h2>Explore Our Events</h2>

          <p>
            A glimpse of our memorable experiences.
          </p>
        </div>

        {/* Category Filters */}

        <div
          className="gallery-filters"
          data-aos="fade-up"
        >
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${
                selectedCategory === category
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setSelectedCategory(category)
              }
            >
              {category}
            </button>
          ))}
        </div>

        {/* Event Cards */}

        <div className="gallery-grid">
          {filteredEvents.map((event, index) => (
            <article
              className="event-card"
              key={event.id}
              data-aos="zoom-in"
              data-aos-delay={(index % 3) * 100}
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