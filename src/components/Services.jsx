import { useRef } from "react";
import events from "../data/events";
import { FaArrowRight } from "react-icons/fa";
import { useGSAP, runWithMotion, revealHeading, revealCards } from "../lib/gsap";

const descriptions = {
    "Corporate Events":
        "Professional corporate meetings, brand experiences and business events.",

    "Sports Events":
        "Exciting sports tournaments, leagues and sporting experiences.",

    "Live Events":
        "Memorable live entertainment, shows and unforgettable experiences.",

    "Conferences":
        "Professional conferences, seminars and business gatherings.",
};

function Services() {
    const servicesRef = useRef(null);

    const categories = [
        ...new Set(events.map((event) => event.category)),
    ];

    const services = categories.map((category) => {

        const categoryEvents = events.filter(
            (event) => event.category === category
        );

        const coverEvent = categoryEvents.find(
            (event) => event.images.length > 0
        );

        return {
            title: category,
            description:
                descriptions[category] ||
                "Professional event management services.",
            image: coverEvent?.images[0],
            totalEvents: categoryEvents.length,
        };
    });

    useGSAP(
        () => {
            runWithMotion(() => {
                revealHeading(".services-heading > *", ".services-heading");
                revealCards(".service-card", ".services-grid", {
                    y: 44,
                    stagger: 0.12,
                });
            });
        },
        { scope: servicesRef }
    );

    return (
        <section ref={servicesRef} id="services" className="services-section">

            <div className="services-container">

                <div className="services-heading">

                    <p className="section-label">
                        WHAT WE DO
                    </p>

                    <h2>Our Event Services</h2>

                    <p>
                        Exceptional experiences. Seamless execution.
                    </p>

                </div>

                <div className="services-grid">

                    {services.map((service) => (

                        <article
                            className="service-card"
                            key={service.title}
                        >

                            <div className="service-image">

                                {service.image ? (
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        loading="lazy"
                                    />
                                ) : (
                                    <p>No image available</p>
                                )}

                            </div>

                            <div className="service-content">

                                <h3>{service.title}</h3>

                                <p>{service.description}</p>

                                <p>
                                    {service.totalEvents} Events
                                </p>

                                <a
                                    href="#gallery"
                                    className="service-link"
                                >
                                    Explore Events <FaArrowRight />
                                </a>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Services;