import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reveals = gsap.utils.toArray(".education-reveal");

      gsap.fromTo(
        reveals,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        ".education-blob",
        { opacity: 0, scale: 0.85 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const degrees = [
    {
      number: "01",
      status: "Current",
      accent: "#ff5f2e",
      title: ["Computer", "Engineering"],
      type: "Bachelor's Degree",
      description:
        "Currently pursuing my Computer Engineering degree while building projects, improving my development skills and exploring different areas of technology.",
      tags: [
        "Programming",
        "Web Development",
        "DBMS",
        "Data Structures",
        "Computer Networks",
      ],
    },
    {
      number: "02",
      status: "In Progress",
      accent: "#7701d0",
      title: ["DevOps", "Course"],
      type: "Professional Learning",
      description:
        "Currently learning the fundamentals of DevOps and exploring how development, automation, deployment and infrastructure work together.",
      tags: ["Git", "CI/CD", "Automation", "Deployment"],
    },
  ];

  const interests = [
    { name: "Web Development", accent: "#ff5f2e" },
    { name: "Full-Stack", accent: "#7701d0" },
    { name: "DevOps", accent: "#e9c400" },
    { name: "AI & Technology", accent: "#2ecfa3" },
  ];

  return (
    <section
      id="education"
      ref={sectionRef}
      className="
        relative
        bg-[#131313]
        text-[#e5e2e1]
        px-6
        md:px-12
        py-28
        md:py-40
        overflow-hidden
      "
    >
      {/* =========================================
          AMBIENT BACKGROUND
      ========================================== */}
      <div
        className="
          education-blob
          pointer-events-none
          absolute
          -top-40
          -right-40
          w-[500px]
          h-[500px]
          rounded-full
          bg-[#ff5f2e]/[0.10]
          blur-[120px]
        "
      />
      <div
        className="
          education-blob
          pointer-events-none
          absolute
          bottom-0
          -left-40
          w-[450px]
          h-[450px]
          rounded-full
          bg-[#7701d0]/[0.12]
          blur-[120px]
        "
      />

      <div className="relative max-w-[1400px] mx-auto">
        {/* =========================================
            LABEL
        ========================================== */}
        <div className="education-reveal flex items-center gap-4 mb-10">
          <span className="font-mono text-xs tracking-[0.25em] text-[#ff5f2e]">
            04
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">
            Education & Learning
          </span>
        </div>

        {/* =========================================
            INTRO
        ========================================== */}
        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[1.1fr_0.6fr]
            gap-10
            lg:gap-24
            items-end
          "
        >
          <h2
            className="
              education-reveal
              font-display
              uppercase
              font-extrabold
              tracking-[-0.065em]
              leading-[0.82]
              text-[clamp(4rem,7.5vw,7.5rem)]
            "
          >
            Always
            <br />
            <span className="text-[#ff5f2e]">Learning.</span>
          </h2>

          <div className="education-reveal max-w-[450px] pb-2">
            <p className="text-lg md:text-xl leading-[1.6] text-white/55">
              My degree gives me the foundation. Projects, experimentation and
              continuous learning are where I build the rest.
            </p>
          </div>
        </div>

        {/* =========================================
            DEGREE CARDS — floating, no hard grid lines
        ========================================== */}
        <div className="mt-20 flex flex-col gap-6">
          {degrees.map((degree, i) => (
            <div
              key={degree.number}
              className={`
                education-reveal
                group
                relative
                flex
                flex-col
                md:flex-row
                md:items-start
                gap-6
                md:gap-14

                p-8
                md:p-10

                rounded-[2rem]

                bg-white/[0.025]

                backdrop-blur-sm

                transition-all
                duration-500

                hover:bg-white/[0.045]

                ${i % 2 === 1 ? "md:ml-16" : ""}
              `}
            >
              {/* ghost number, sits behind content for depth rather than a line */}
              <span
                className="
                  pointer-events-none
                  select-none
                  absolute
                  -top-6
                  right-6
                  font-display
                  text-[6rem]
                  md:text-[8rem]
                  font-extrabold
                  leading-none
                  opacity-[0.04]
                "
              >
                {degree.number}
              </span>

              {/* title block */}
              <div className="relative shrink-0 md:w-[220px]">
                <span
                  className="font-mono text-[9px] uppercase tracking-[0.2em]"
                  style={{ color: degree.accent }}
                >
                  {degree.status}
                </span>

                <h3 className="mt-3 font-display text-2xl md:text-3xl font-bold tracking-tight">
                  {degree.title[0]}
                  <br />
                  {degree.title[1]}
                </h3>
              </div>

              {/* description block */}
              <div className="relative flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
                    {degree.type}
                  </span>

                  <span
                    className="
                      text-white/20
                      transition-all
                      duration-300
                      group-hover:translate-x-1
                    "
                    style={{ color: undefined }}
                  >
                    <span
                      className="transition-colors duration-300"
                      style={{ "--tw-text-opacity": 1 }}
                    >
                      ↗
                    </span>
                  </span>
                </div>

                <p className="mt-4 max-w-[700px] text-sm md:text-base leading-[1.7] text-white/40">
                  {degree.description}
                </p>

                <div className="flex flex-wrap gap-x-5 gap-y-2 mt-6">
                  {degree.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] text-white/30"
                    >
                      <span style={{ color: degree.accent }}>+</span> {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* =========================================
            BEYOND CLASSROOM
        ========================================== */}
        <div className="education-reveal mt-28">
          <div
            className="
              flex
              flex-col
              md:flex-row
              md:items-end
              md:justify-between
              gap-5
              mb-10
            "
          >
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#e9c400]">
                Beyond The Classroom
              </span>
              <h3 className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight">
                What I'm Exploring
              </h3>
            </div>

            <p className="max-w-[400px] text-sm leading-relaxed text-white/35">
              Areas I'm actively interested in and building toward.
            </p>
          </div>

          {/* =====================================
              FLOWING TAG CLOUD — replaces bordered list
          ====================================== */}
          <div className="flex flex-wrap gap-4">
            {interests.map((interest) => (
              <div
                key={interest.name}
                className="
                  group
                  flex
                  items-center
                  gap-3

                  px-6
                  py-4

                  rounded-full

                  bg-white/[0.03]

                  transition-all
                  duration-300

                  hover:bg-white/[0.06]
                  hover:-translate-y-1
                "
              >
                <span
                  className="h-[6px] w-[6px] rounded-full transition-transform duration-300 group-hover:scale-150"
                  style={{ backgroundColor: interest.accent }}
                />

                <h4 className="font-display text-lg md:text-xl font-semibold whitespace-nowrap">
                  {interest.name}
                </h4>

                <span
                  className="
                    text-white/20
                    text-base
                    transition-all
                    duration-300
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                  "
                  style={{ color: undefined }}
                >
                  ↗
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================
            BOTTOM
        ========================================== */}
        <div
          className="
            education-reveal
            mt-24
            flex
            flex-col
            md:flex-row
            md:items-center
            md:justify-between
            gap-5
          "
        >
          <p className="font-display text-xl md:text-2xl text-white/50">
            Still learning. Still experimenting. Still building.
          </p>

          <span className="font-mono text-[9px] tracking-[0.2em] text-white/25">
            THE JOURNEY CONTINUES →
          </span>
        </div>
      </div>
    </section>
  );
};

export default Education;
