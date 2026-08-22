import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".about-label", {
        y: 25,
        opacity: 0,
        duration: 0.6,
      })
        .from(
          ".about-title",
          {
            y: 70,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.3",
        )
        .from(
          ".about-line",
          {
            scaleX: 0,
            transformOrigin: "left",
            duration: 0.7,
          },
          "-=0.4",
        )
        .from(
          ".about-main-text",
          {
            y: 40,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.3",
        )
        .from(
          ".about-secondary-text",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.5",
        )
        .from(
          ".about-photo",
          {
            y: 50,
            scale: 0.96,
            opacity: 0,
            duration: 1,
          },
          "-=0.7",
        )
        .from(
          ".about-point",
          {
            y: 20,
            opacity: 0,
            stagger: 0.12,
            duration: 0.5,
          },
          "-=0.5",
        );
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={aboutRef}
      className="
        relative
        bg-[#131313]
        text-[#e5e2e1]
        px-6
        md:px-12
        py-32
        md:py-40
        overflow-hidden
      "
    >
      <div className="max-w-[1400px] mx-auto">
        {/* ================= LABEL ================= */}

        <div className="about-label flex items-center gap-4 mb-8">
          <span
            className="
              font-mono
              text-xs
              tracking-[0.25em]
              text-[#ff5f2e]
            "
          >
            01
          </span>

          <span
            className="
              font-mono
              text-xs
              uppercase
              tracking-[0.2em]
              text-white/40
            "
          >
            About Me
          </span>
        </div>

        {/* ================= TITLE ================= */}

        <h2
          className="
            about-title
            font-display
            uppercase
            font-extrabold
            tracking-[-0.065em]
            leading-[0.85]
            text-[clamp(4rem,10vw,9rem)]
          "
        >
          Who am I<span className="text-[#ff5f2e]">?</span>
        </h2>

        {/* LINE */}

        <div
          className="
            about-line
            mt-10
            w-full
            h-px
            bg-white/10
          "
        />

        {/* ================= MAIN GRID ================= */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[1fr_0.65fr]
            gap-14
            lg:gap-24
            mt-16
            items-start
          "
        >
          {/* ================= TEXT ================= */}

          <div>
            <p
              className="
                about-main-text
                font-display
                text-[clamp(1.8rem,3vw,3.2rem)]
                leading-[1.12]
                tracking-[-0.03em]
                max-w-[850px]
              "
            >
              I'm Omkar, a Computer Engineering student who loves turning ideas
              into usable digital experiences.
            </p>

            <p
              className="
                about-secondary-text
                mt-8
                max-w-[720px]
                text-base
                md:text-lg
                leading-[1.8]
                text-white/50
              "
            >
              I enjoy building websites from scratch, experimenting with new
              technologies, and using AI as a tool to bring ideas to life. I
              believe a good digital experience should be simple enough for
              everyone to understand, regardless of their technical background.
            </p>

            {/* ================= POINTS ================= */}

            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-3
                gap-3
                mt-12
                max-w-[850px]
              "
            >
              {/* BUILD */}

              <div
                className="
                  about-point
                  group
                  border-t
                  border-white/10
                  pt-5
                  pr-4
                "
              >
                <div className="flex items-center justify-between">
                  <span
                    className="
                      font-mono
                      text-[10px]
                      tracking-[0.15em]
                      text-[#ff5f2e]
                    "
                  >
                    01
                  </span>

                  <span
                    className="
                      text-white/20
                      group-hover:text-[#ff5f2e]
                      transition-colors
                    "
                  >
                    ↗
                  </span>
                </div>

                <h3
                  className="
                    mt-6
                    font-display
                    text-xl
                    font-bold
                  "
                >
                  Build
                </h3>

                <p
                  className="
                    mt-2
                    text-sm
                    leading-relaxed
                    text-white/40
                  "
                >
                  Turning ideas into working digital products.
                </p>
              </div>

              {/* EXPERIMENT */}

              <div
                className="
                  about-point
                  group
                  border-t
                  border-white/10
                  pt-5
                  pr-4
                "
              >
                <div className="flex items-center justify-between">
                  <span
                    className="
                      font-mono
                      text-[10px]
                      tracking-[0.15em]
                      text-[#7701d0]
                    "
                  >
                    02
                  </span>

                  <span
                    className="
                      text-white/20
                      group-hover:text-[#7701d0]
                      transition-colors
                    "
                  >
                    ↗
                  </span>
                </div>

                <h3
                  className="
                    mt-6
                    font-display
                    text-xl
                    font-bold
                  "
                >
                  Experiment
                </h3>

                <p
                  className="
                    mt-2
                    text-sm
                    leading-relaxed
                    text-white/40
                  "
                >
                  Learning, experimenting and trying new technologies.
                </p>
              </div>

              {/* COLLABORATE */}

              <div
                className="
                  about-point
                  group
                  border-t
                  border-white/10
                  pt-5
                  pr-4
                "
              >
                <div className="flex items-center justify-between">
                  <span
                    className="
                      font-mono
                      text-[10px]
                      tracking-[0.15em]
                      text-[#e9c400]
                    "
                  >
                    03
                  </span>

                  <span
                    className="
                      text-white/20
                      group-hover:text-[#e9c400]
                      transition-colors
                    "
                  >
                    ↗
                  </span>
                </div>

                <h3
                  className="
                    mt-6
                    font-display
                    text-xl
                    font-bold
                  "
                >
                  Collaborate
                </h3>

                <p
                  className="
                    mt-2
                    text-sm
                    leading-relaxed
                    text-white/40
                  "
                >
                  Building better ideas through teamwork and collaboration.
                </p>
              </div>
            </div>
          </div>

          {/* ================= PHOTO ================= */}

          <div
            className="
              about-photo
              relative
              w-full
              h-[420px]
              md:h-[520px]
              lg:h-[580px]
              overflow-hidden
              rounded-[2rem]
              border
              border-white/10
              bg-[#0e0e0e]
            "
          >
            <img
              src="/omkar.png"
              alt="Omkar Daulatabad"
              className="
                w-full
                h-full
                object-cover
                object-top
                grayscale
                opacity-90
                transition-transform
                duration-700
                hover:scale-[1.03]
              "
            />

            {/* IMAGE GRADIENT */}

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-[#131313]
                via-transparent
                to-transparent
              "
            />

            {/* PHOTO INFO */}

            <div
              className="
                absolute
                bottom-6
                left-6
                right-6
                flex
                items-end
                justify-between
              "
            >
              <div>
                <p
                  className="
                    font-mono
                    text-[9px]
                    uppercase
                    tracking-[0.25em]
                    text-white/40
                  "
                >
                  Currently
                </p>

                <p
                  className="
                    mt-2
                    font-display
                    text-xl
                    font-bold
                  "
                >
                  Building & Learning
                </p>
              </div>

              <span
                className="
                  font-mono
                  text-xs
                  text-[#ff5f2e]
                "
              ></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
