"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

const Hero = () => {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      // Initial states
      gsap.set(".hero-status", {
        y: -20,
        opacity: 0,
      });

      gsap.set(".hero-photo", {
        y: 100,
        opacity: 0,
        scale: 1.05,
      });

      gsap.set(".hero-outline-name", {
        opacity: 0,
        x: -80,
      });

      gsap.set(".hero-solid-name", {
        opacity: 0,
        x: 80,
      });

      gsap.set(".hero-intro", {
        opacity: 0,
        y: 50,
      });

      gsap.set(".hero-social", {
        opacity: 0,
        x: 30,
      });

      // Animation
      tl.to(".hero-status", {
        y: 0,
        opacity: 1,
        duration: 0.6,
      })
        .to(
          ".hero-photo",
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
          },
          "-=0.2",
        )
        .to(
          ".hero-outline-name",
          {
            x: 0,
            opacity: 1,
            duration: 1,
          },
          "-=0.8",
        )
        .to(
          ".hero-solid-name",
          {
            x: 0,
            opacity: 1,
            duration: 1,
          },
          "-=0.8",
        )
        .to(
          ".hero-intro",
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
          },
          "-=0.5",
        )
        .to(
          ".hero-social",
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
          },
          "-=0.5",
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="
        relative
        min-h-screen
        w-full
        overflow-hidden
        bg-[#111111]
        text-white
      "
    >
      {/* =====================================================
          AVAILABILITY
      ===================================================== */}

      <div
        className="
          hero-status

          absolute
          left-6
          top-28

          z-[60]

          flex
          items-center
          gap-2

          rounded-full

          border
          border-white/10

          bg-[#181818]

          px-4
          py-2.5

          text-[11px]
          md:text-[12px]

          text-white/70

          shadow-[0_8px_30px_rgba(0,0,0,0.35)]
        "
      >
        <span
          className="
            h-2
            w-2

            rounded-full

            bg-green-400

            shadow-[0_0_10px_rgba(74,222,128,0.7)]
          "
        />
        Available for New Projects
      </div>

      {/* =====================================================
          PHOTO
      ===================================================== */}

      <div
        className="
          hero-photo

          absolute

          bottom-0
          left-1/2

          z-[20]

          -translate-x-1/2

          w-[340px]
          sm:w-[400px]
          md:w-[470px]
          lg:w-[520px]

          h-[66vh]
          sm:h-[69vh]
          md:h-[73vh]

          overflow-hidden
        "
      >
        <img
          src="/omkar.png"
          alt="Omkar Daulatabad"
          className="
            h-full
            w-full

            object-cover
            object-top

            grayscale

            select-none
          "
        />

        {/* Image bottom fade */}

        <div
          className="
            absolute
            inset-x-0
            bottom-0

            h-[38%]

            bg-gradient-to-t
            from-[#111111]
            via-[#111111]/70
            to-transparent
          "
        />
      </div>

      {/* =====================================================
          BIG OUTLINE OMKAR
      ===================================================== */}

      <div
        className="
          hero-outline-name

          pointer-events-none
          select-none

          absolute
          inset-x-0

          top-[22%]

          z-[30]

          flex
          justify-center

          overflow-visible
        "
      >
        <h1
          className="
            whitespace-nowrap

            font-sans
            font-semibold

            text-[clamp(5rem,12vw,11rem)]

            leading-none

            tracking-[-0.075em]

            text-transparent

            [-webkit-text-stroke:2px_rgba(255,255,255,0.38)]
          "
        >
          OMKAR
        </h1>
      </div>

      {/* =====================================================
          BIG SOLID OMKAR
      ===================================================== */}

      <div
        className="
          hero-solid-name

          pointer-events-none
          select-none

          absolute
          inset-x-0

          top-[43%]

          z-[40]

          flex
          justify-center

          overflow-visible
        "
      >
        <h2
          className="
            whitespace-nowrap

            font-sans
            font-semibold

            text-[clamp(5rem,12vw,11rem)]

            leading-none

            tracking-[-0.075em]

            text-[#f1efed]
          "
        ></h2>
      </div>

      {/* =====================================================
          DAULATABAD OUTLINE
      ===================================================== */}

      <div
        className="
          pointer-events-none
          select-none

          absolute
          inset-x-0

          top-[57%]

          z-[35]

          flex
          justify-center

          overflow-visible
        "
      >
        <h2
          className="
            whitespace-nowrap

            font-sans
            font-semibold

            text-[clamp(3rem,8.2vw,8rem)]

            leading-none

            tracking-[-0.065em]

            text-transparent

            [-webkit-text-stroke:1.5px_rgba(255,255,255,0.32)]
          "
        >
          DAULATABAD
        </h2>
      </div>

      {/* =====================================================
          LEFT INTRO
      ===================================================== */}

      <div
        className="
          hero-intro

          absolute

          left-6
          md:left-10
          lg:left-[6%]

          bottom-[6%]

          z-[60]

          w-[380px]
          max-w-[calc(100%-48px)]
        "
      >
        {/* Role */}

        <div
          className="
            mb-3

            font-mono

            text-[10px]
            md:text-[11px]

            uppercase

            tracking-[0.25em]

            text-[#ff9d84]
          "
        >
          WEB DEVELOPER
          <span className="mx-2 text-white/30">·</span>
          DEVOPS LEARNER
        </div>

        {/* Main Heading */}

        <h3
          className="
            font-sans
            font-medium

            text-[clamp(2.5rem,4vw,4rem)]

            leading-[0.95]

            tracking-[-0.055em]

            text-white
          "
        >
          Turning ideas into
          <br />
          <span className="text-[#ff5f2e]">reality.</span>
        </h3>

        {/* Description */}

        <p
          className="
            mt-4

            max-w-[390px]

            font-sans

            text-[14px]
            md:text-[15px]

            leading-[1.55]

            text-white/50
          "
        >
          I build usable websites from scratch, combining development,
          creativity and AI to turn ideas into digital experiences anyone can
          understand.
        </p>

        {/* =================================================
            BUTTONS
        ================================================= */}

        <div
          className="
            mt-6

            flex
            flex-wrap
            items-center

            gap-3
          "
        >
          {/* PROJECT BUTTON */}

          <a
            href="#projects"
            className="
              group

              inline-flex
              items-center
              justify-center

              min-w-[190px]

              rounded-full

              bg-[#ff5f2e]

              px-8
              py-4

              font-sans

              text-[15px]
              font-semibold

              text-white

              whitespace-nowrap

              transition-all
              duration-300

              hover:-translate-y-1

              hover:bg-[#ff7045]

              shadow-[0_10px_30px_rgba(255,95,46,0.22)]
            "
          >
            View My Projects
            <span
              className="
                ml-2

                text-[17px]

                transition-transform
                duration-300

                group-hover:translate-x-1
                group-hover:-translate-y-0.5
              "
            ></span>
          </a>

          {/* CONNECT BUTTON */}

          <a
            href="#contact"
            className="
              inline-flex
              items-center
              justify-center

              min-w-[155px]

              rounded-full

              border
              border-white/20

              bg-[#151515]/80

              px-8
              py-4

              font-sans

              text-[15px]
              font-medium

              text-white/80

              whitespace-nowrap

              backdrop-blur-md

              transition-all
              duration-300

              hover:-translate-y-1

              hover:border-white/40

              hover:bg-white/[0.08]

              hover:text-white
            "
          >
            Let's Connect
          </a>
        </div>

        {/* =================================================
            SOCIALS UNDER BUTTONS
        ================================================= */}

        <div
          className="
            mt-4

            flex
            items-center

            gap-5
          "
        >
          {["Instagram", "GitHub", "LinkedIn", "Discord"].map((social) => (
            <a
              key={social}
              href="#"
              className="
                text-[11px]

                text-white/35

                transition-all
                duration-300

                hover:text-[#ff5f2e]

                hover:-translate-y-0.5
              "
            >
              {social}
              <span className="ml-1">↗</span>
            </a>
          ))}
        </div>
      </div>

      {/* =====================================================
          SCROLL
      ===================================================== */}

      <div
        className="
          absolute

          bottom-6

          left-1/2

          z-[60]

          -translate-x-1/2

          flex
          flex-col
          items-center
        "
      >
        <span
          className="
            mb-2

            font-mono

            text-[9px]

            uppercase

            tracking-[0.4em]

            text-white/30
          "
        >
          Scroll
        </span>

        <div
          className="
            h-8
            w-px

            bg-gradient-to-b
            from-[#ff5f2e]
            to-transparent
          "
        />
      </div>
    </section>
  );
};

export default Hero;
