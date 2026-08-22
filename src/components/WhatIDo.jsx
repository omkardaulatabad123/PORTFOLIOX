import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WhatIDo = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray(".what-reveal");

      gsap.fromTo(
        elements,
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      number: "01",
      title: "Web Development",
      description:
        "Building responsive websites and interactive interfaces from scratch with a focus on usability and clean design.",
      status: "Frontend",
      tools: ["HTML", "CSS", "JavaScript", "React", "Tailwind", "GSAP"],
      color: "#ff5f2e",
    },
    {
      number: "02",
      title: "Full-Stack Development",
      description:
        "Expanding from frontend into complete applications with backend logic, APIs, databases and authentication.",
      status: "Currently Learning",
      tools: ["React", "Backend", "APIs", "Database"],
      color: "#7701d0",
    },
    {
      number: "03",
      title: "AI-Assisted Development",
      description:
        "Using AI to explore ideas, prototype faster, solve problems and turn concepts into working digital experiences.",
      status: "Active Interest",
      tools: ["AI Tools", "Prompting", "Prototyping"],
      color: "#e9c400",
    },
    {
      number: "04",
      title: "DevOps",
      description:
        "Learning how applications move from development to deployment through Git, automation and CI/CD workflows.",
      status: "Beginner",
      tools: ["Git", "CI/CD", "Automation", "Deployment"],
      color: "#ff5f2e",
    },
  ];

  const toolkit = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind",
    "Git",
    "GitHub",
    "GSAP",
    "Java",
    "VS Code",
  ];

  return (
    <section
      ref={sectionRef}
      className="
        relative
        bg-[#131313]
        text-[#e5e2e1]
        px-6
        md:px-12
        py-28
        md:py-36
        overflow-hidden
      "
    >
      <div className="max-w-[1400px] mx-auto">
        {/* =========================================
            HEADER
        ========================================== */}

        <div className="what-reveal flex items-center gap-4 mb-8">
          <span
            className="
              font-mono
              text-xs
              tracking-[0.25em]
              text-[#ff5f2e]
            "
          >
            02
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
            What I Do
          </span>
        </div>

        {/* =========================================
            TITLE + INTRO
        ========================================== */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[1fr_0.75fr]
            gap-10
            lg:gap-24
            items-end
          "
        >
          <h2
            className="
              what-reveal
              font-display
              uppercase
              font-extrabold
              tracking-[-0.065em]
              leading-[0.82]
              text-[clamp(4rem,8vw,8rem)]
            "
          >
            What I
            <br />
            <span className="text-[#ff5f2e]">Build.</span>
          </h2>

          <div className="what-reveal pb-2">
            <p
              className="
                text-lg
                md:text-xl
                leading-[1.6]
                text-white/60
                max-w-[500px]
              "
            >
              I build websites and digital experiences from scratch, combining
              development, creativity and AI.
            </p>

            <p
              className="
                mt-4
                text-sm
                leading-relaxed
                text-white/35
                max-w-[480px]
              "
            >
              My strongest focus is frontend development. I'm currently
              expanding into full-stack development and DevOps.
            </p>
          </div>
        </div>

        {/* =========================================
            SERVICES
        ========================================== */}

        <div className="mt-14 border-t border-white/10">
          {services.map((service) => (
            <div
              key={service.number}
              className="
                what-reveal
                service-row
                group
                relative
                grid
                grid-cols-[45px_1fr]
                md:grid-cols-[65px_1fr_300px]
                gap-5
                md:gap-8
                py-9
                md:py-11
                border-b
                border-white/10
                transition-all
                duration-500
                hover:bg-white/[0.015]
                hover:px-4
              "
            >
              {/* NUMBER */}

              <div
                className="
                  font-mono
                  text-xs
                  pt-1
                "
                style={{ color: service.color }}
              >
                {service.number}
              </div>

              {/* MAIN CONTENT */}

              <div>
                <div className="flex items-center gap-4">
                  <h3
                    className="
                      font-display
                      text-2xl
                      md:text-4xl
                      font-bold
                      tracking-[-0.03em]
                      transition-transform
                      duration-500
                      group-hover:translate-x-2
                    "
                  >
                    {service.title}
                  </h3>

                  <span
                    className="
                      text-white/20
                      group-hover:text-white/70
                      transition-colors
                    "
                  >
                    ↗
                  </span>
                </div>

                {/* DESCRIPTION */}

                <p
                  className="
                    mt-4
                    max-w-[700px]
                    text-sm
                    md:text-base
                    leading-relaxed
                    text-white/40
                  "
                >
                  {service.description}
                </p>

                {/* TOOLS */}

                <div
                  className="
                    flex
                    flex-wrap
                    gap-2
                    mt-5
                  "
                >
                  {service.tools.map((tool) => (
                    <span
                      key={tool}
                      className="
                        px-3
                        py-1.5
                        rounded-full
                        border
                        border-white/10
                        bg-white/[0.02]
                        font-mono
                        text-[10px]
                        text-white/45
                      "
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* RIGHT INFO */}

              <div
                className="
                  hidden
                  md:flex
                  flex-col
                  justify-center
                  border-l
                  border-white/10
                  pl-8
                "
              >
                <span
                  className="
                    font-mono
                    text-[9px]
                    uppercase
                    tracking-[0.2em]
                    text-white/25
                  "
                >
                  Status
                </span>

                <span
                  className="
                    mt-2
                    font-display
                    text-sm
                    font-semibold
                  "
                  style={{ color: service.color }}
                >
                  {service.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* =========================================
            TOOLKIT
        ========================================== */}

        <div
          className="
            what-reveal
            mt-20
            pt-10
            border-t
            border-white/10
          "
        >
          <div
            className="
              flex
              flex-col
              md:flex-row
              md:items-start
              md:justify-between
              gap-10
            "
          >
            {/* TOOLKIT TITLE */}

            <div className="max-w-[400px]">
              <span
                className="
                  font-mono
                  text-[10px]
                  uppercase
                  tracking-[0.2em]
                  text-[#ff5f2e]
                "
              >
                Current Toolkit
              </span>

              <h3
                className="
                  mt-3
                  font-display
                  text-3xl
                  md:text-4xl
                  font-bold
                  tracking-tight
                "
              >
                Tools I work with.
              </h3>

              <p
                className="
                  mt-3
                  text-sm
                  leading-relaxed
                  text-white/35
                "
              >
                A growing toolkit that I use to build, experiment and learn.
              </p>
            </div>

            {/* TOOL LIST */}

            <div
              className="
                max-w-[650px]
                flex
                flex-wrap
                gap-3
              "
            >
              {toolkit.map((tool, index) => (
                <div
                  key={tool}
                  className="
                    px-5
                    py-3
                    rounded-full
                    border
                    border-white/10
                    bg-white/[0.02]
                    font-mono
                    text-xs
                    text-white/55
                    transition-all
                    duration-300
                    hover:border-[#ff5f2e]/40
                    hover:text-white
                    hover:bg-[#ff5f2e]/5
                  "
                >
                  <span className="mr-2 text-[#ff5f2e]/60">0{index + 1}</span>

                  {tool}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =========================================
            BOTTOM STATEMENT
        ========================================== */}

        <div
          className="
            what-reveal
            mt-20
            pt-8
            border-t
            border-white/10
            flex
            flex-col
            md:flex-row
            md:items-center
            md:justify-between
            gap-6
          "
        >
          <p
            className="
              font-display
              text-xl
              md:text-2xl
              text-white/50
              max-w-[700px]
            "
          >
            I'm not trying to know everything. I'm building, learning and
            getting better with every project.
          </p>

          <a
            href="#projects"
            className="
              inline-flex
              items-center
              justify-center
              w-fit
              px-7
              py-3
              rounded-full
              bg-[#ff5f2e]
              text-white
              text-sm
              font-semibold
              whitespace-nowrap
              transition-all
              duration-300
              hover:bg-[#ff7045]
              hover:-translate-y-1
            "
          >
            See My Work ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;
