import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Navigation,
  Pagination,
  EffectFade,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import banner1 from "../assets/banners/banner1.png";
import banner2 from "../assets/banners/banner2.png";
import banner3 from "../assets/banners/banner3.png";

const banners = [
  {
    image: banner1,
    subtitle: "WELCOME TO OUR WORLD OF EVENTS",
    title: "Creating Unforgettable Experiences",
    description:
      "Transforming your vision into extraordinary events.",
  },
  {
    image: banner2,
    subtitle: "CREATIVITY MEETS EXCELLENCE",
    title: "Turning Ideas Into Reality",
    description:
      "Professional event planning, management and execution.",
  },
  {
    image: banner3,
    subtitle: "EXPERIENCE THE EXTRAORDINARY",
    title: "Every Event. A Unique Story.",
    description:
      "Delivering memorable experiences with passion and precision.",
  },
];

function Hero() {
  return (
    <section id="home" className="hero">

      <Swiper
        modules={[
          Autoplay,
          Navigation,
          Pagination,
          EffectFade,
        ]}
        slidesPerView={1}
        loop={true}
        effect="fade"
        speed={1000}
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 4500,
          disableOnInteraction: false,
        }}
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={index}>

            <div
              className="hero-slide"
              style={{
                backgroundImage: `url("${banner.image}")`,
              }}
            >
              <div className="hero-overlay"></div>

              <div className="hero-content">

                <p className="hero-subtitle">
                  {banner.subtitle}
                </p>

                <h1>{banner.title}</h1>

                <p className="hero-description">
                  {banner.description}
                </p>

                <div className="hero-buttons">

                  <a
                    href="#services"
                    className="hero-primary-btn"
                  >
                    Explore Our Services
                  </a>

                  <a
                    href="#contact"
                    className="hero-secondary-btn"
                  >
                    Contact Us
                  </a>

                </div>
              </div>
            </div>

          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
}

export default Hero;