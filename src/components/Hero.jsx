import { useRef } from "react";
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

import {
  gsap,
  useGSAP,
  runWithMotion,
  REDUCED_MOTION_QUERY,
} from "../lib/gsap";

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
  const heroRef = useRef(null);

  const { contextSafe } = useGSAP(
    () => {
      runWithMotion(() => {
        gsap.to(".hero-slide-bg-wrap", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".hero-parallax-layer", {
          y: 55,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: heroRef }
  );

  const animateSlide = contextSafe((swiper) => {
    if (!window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

    const activeSlide = swiper?.slides?.[swiper.activeIndex];
    if (!activeSlide) return;

    const textTargets = activeSlide.querySelectorAll(
      ".hero-subtitle, h1, .hero-description, .hero-buttons"
    );
    const bgTarget = activeSlide.querySelector(".hero-slide-bg");

    gsap.killTweensOf(textTargets);
    gsap.fromTo(
      textTargets,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );

    if (bgTarget) {
      gsap.killTweensOf(bgTarget);
      gsap.fromTo(
        bgTarget,
        { scale: 1.08 },
        {
          scale: 1,
          duration: 4.5,
          ease: "power1.out",
        }
      );
    }
  });

  return (
    <section ref={heroRef} id="home" className="hero">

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
        onSwiper={animateSlide}
        onSlideChangeTransitionStart={animateSlide}
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={index}>

            <div className="hero-slide">
              <div className="hero-slide-bg-wrap" aria-hidden="true">
                <div
                  className="hero-slide-bg"
                  style={{
                    backgroundImage: `url("${banner.image}")`,
                  }}
                />
              </div>

              <div className="hero-overlay"></div>

              <div className="hero-parallax-layer">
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
            </div>

          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
}

export default Hero;