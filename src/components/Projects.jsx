import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const projectsRef = useRef(null);

  const projects = [
    {
      number: "01",
      title: "Digital Wellbeing",
      category: "Web Application",
      description:
        "A digital wellbeing experience designed to help users understand their screen habits and build healthier usage patterns.",
      technologies: ["React", "JavaScript", "CSS", "UI/UX"],
      status: "Featured",
      color: "#ff5f2e",
      slug: "digital-wellbeing",
    },

    {
      number: "02",
      title: "Smart Timetable",
      category: "Web Application",
      description:
        "A timetable generation concept designed around constraints, making it easier to create organized schedules without manually solving every conflict.",
      technologies: ["React", "JavaScript", "Algorithms"],
      status: "Prototype",
      color: "#7701d0",
      slug: "smart-timetable",
    },

    {
      number: "03",
      title: "Travel Explorer",
      category: "Frontend Experience",
      description:
        "An interactive travel platform concept focused on exploring destinations through a clean and engaging user experience.",
      technologies: ["HTML", "CSS", "JavaScript", "UI/UX"],
      status: "Concept",
      color: "#e9c400",
      slug: "travel-explorer",
    },

    {
      number: "04",
      title: "Task Manager",
      category: "Web Application",
      description:
        "A practical task management interface focused on creating, organizing and updating tasks through a simple interactive workflow.",
      technologies: ["HTML", "CSS", "JavaScript", "LocalStorage"],
      status: "Built",
      color: "#ff5f2e",
      slug: "task-manager",
    },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: projectsRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      intro
        .from(".projects-label", {
          y: 25,
          opacity: 0,
          duration: 0.6,
        })
        .from(
          ".projects-heading",
          {
            y: 70,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.3",
        )
        .from(
          ".projects-intro",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.5",
        );

      gsap.utils.toArray(".project-row").forEach((row) => {
        gsap.fromTo(
          row,
          {
            y: 60,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, projectsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={projectsRef}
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
      <div className="max-w-[1400px] mx-auto">
        {/* =========================================
            HEADER
        ========================================== */}

        <div
          className="
            projects-label
            flex
            items-center
            gap-4
            mb-8
          "
        >
          <br />
          <br />

          <span
            className="
              font-mono
              text-xs
              uppercase
              tracking-[0.2em]
              text-white/40
            "
          >
            Selected Projects
          </span>
        </div>

        {/* =========================================
            TITLE + INTRO
        ========================================== */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[1fr_0.7fr]
            gap-10
            lg:gap-24
            items-end
          "
        >
          <h2
            className="
              projects-heading
              font-display
              uppercase
              font-extrabold
              tracking-[-0.065em]
              leading-[0.82]
              text-[clamp(4rem,9vw,9rem)]
            "
          >
            Things
            <br />
            <span className="text-[#ff5f2e]">I've Built.</span>
          </h2>

          <div className="projects-intro pb-2">
            <p
              className="
                text-lg
                md:text-xl
                leading-[1.6]
                text-white/60
                max-w-[520px]
              "
            >
              A collection of projects that show how I think, build and
              experiment with technology.
            </p>

            <p
              className="
                mt-4
                text-sm
                leading-relaxed
                text-white/30
                max-w-[480px]
              "
            >
              More projects will be added as I continue learning and building.
            </p>
          </div>
        </div>

        {/* =========================================
            PROJECT LIST
        ========================================== */}

        <div className="mt-16 border-t border-white/10">
          {projects.map((project) => (
            <article
              key={project.number}
              className="
                project-row
                group
                relative
                border-b
                border-white/10
                py-10
                md:py-14
                transition-all
                duration-500
                hover:bg-white/[0.015]
              "
            >
              <div
                className="
                  grid
                  grid-cols-1
                  md:grid-cols-[70px_1fr_320px]
                  gap-6
                  md:gap-10
                "
              >
                {/* ================= NUMBER ================= */}

                <div
                  className="
                    font-mono
                    text-xs
                    pt-2
                  "
                  style={{ color: project.color }}
                >
                  {project.number}
                </div>

                {/* ================= MAIN ================= */}

                <div>
                  {/* CATEGORY */}

                  <div
                    className="
                      flex
                      items-center
                      gap-3
                      mb-4
                    "
                  >
                    <span
                      className="
                        font-mono
                        text-[9px]
                        uppercase
                        tracking-[0.18em]
                        text-white/30
                      "
                    >
                      {project.category}
                    </span>

                    <span className="text-white/15">/</span>

                    <span
                      className="
                        font-mono
                        text-[9px]
                        uppercase
                        tracking-[0.18em]
                      "
                      style={{ color: project.color }}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* TITLE */}

                  <div className="flex items-center gap-4">
                    <h3
                      className="
                        font-display
                        text-3xl
                        md:text-5xl
                        lg:text-6xl
                        font-bold
                        tracking-[-0.04em]
                        transition-transform
                        duration-500
                        group-hover:translate-x-3
                      "
                    >
                      {project.title}
                    </h3>

                    <span
                      className="
                        text-2xl
                        text-white/15
                        transition-all
                        duration-500
                        group-hover:text-white
                        group-hover:translate-x-2
                      "
                    >
                      ↗
                    </span>
                  </div>

                  {/* DESCRIPTION */}

                  <p
                    className="
                      mt-5
                      max-w-[700px]
                      text-sm
                      md:text-base
                      leading-relaxed
                      text-white/40
                    "
                  >
                    {project.description}
                  </p>

                  {/* TECHNOLOGIES */}

                  <div
                    className="
                      flex
                      flex-wrap
                      gap-2
                      mt-6
                    "
                  >
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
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
                          transition-colors
                          duration-300
                          group-hover:border-white/20
                        "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* ================= PROJECT PREVIEW ================= */}

                <div
                  className="
                    relative
                    hidden
                    md:block
                    h-[190px]
                    rounded-2xl
                    overflow-hidden
                    border
                    border-white/10
                    bg-[#0d0d0d]
                  "
                >
                  {/* ABSTRACT PREVIEW */}

                  <div
                    className="
                      absolute
                      inset-0
                      opacity-30
                    "
                    style={{
                      background: `
                        radial-gradient(
                          circle at 30% 30%,
                          ${project.color},
                          transparent 55%
                        ),
                        radial-gradient(
                          circle at 80% 70%,
                          #7701d0,
                          transparent 50%
                        )
                      `,
                    }}
                  />

                  {/* GRID */}

                  <div
                    className="
                      absolute
                      inset-0
                      opacity-10
                      bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)]
                      bg-[size:35px_35px]
                    "
                  />

                  {/* PROJECT NUMBER */}

                  <div
                    className="
                      absolute
                      top-5
                      left-5
                      font-mono
                      text-[10px]
                      text-white/40
                    "
                  >
                    PROJECT / {project.number}
                  </div>

                  {/* LARGE SYMBOL */}

                  <div
                    className="
                      absolute
                      inset-0
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <span
                      className="
                        font-display
                        text-7xl
                        font-extrabold
                        text-white/[0.06]
                        transition-all
                        duration-700
                        group-hover:text-white/[0.12]
                        group-hover:scale-110
                      "
                    >
                      {project.number}
                    </span>
                  </div>

                  {/* VIEW */}

                  <div
                    className="
                      absolute
                      bottom-5
                      left-5
                      right-5
                      flex
                      justify-between
                      items-center
                    "
                  >
                    <span
                      className="
                        font-mono
                        text-[9px]
                        uppercase
                        tracking-[0.15em]
                        text-white/30
                      "
                    >
                      View Case Study
                    </span>

                    <span
                      className="
                        w-8
                        h-8
                        rounded-full
                        border
                        border-white/10
                        flex
                        items-center
                        justify-center
                        text-xs
                        transition-all
                        duration-300
                        group-hover:bg-[#ff5f2e]
                        group-hover:border-[#ff5f2e]
                      "
                    >
                      ↗
                    </span>
                  </div>
                </div>
              </div>

              {/* ================= MOBILE LINK ================= */}

              <div
                className="
                  md:hidden
                  mt-6
                "
              >
                <a
                  href={`/projects/${project.slug}`}
                  className="
                    inline-flex
                    items-center
                    gap-2
                    font-mono
                    text-xs
                    text-[#ff5f2e]
                  "
                >
                  View Case Study ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* =========================================
            BOTTOM
        ========================================== */}

        <div
          className="
            mt-16
            flex
            flex-col
            md:flex-row
            md:items-center
            md:justify-between
            gap-6
          "
        >
          <div>
            <span
              className="
                font-mono
                text-[9px]
                uppercase
                tracking-[0.2em]
                text-white/25
              "
            >
              More coming soon
            </span>

            <p
              className="
                mt-2
                font-display
                text-xl
                text-white/50
              "
            >
              I'm always building something new.
            </p>
          </div>

          <a
            href="#contact"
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
            Let's Build Something ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
