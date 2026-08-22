"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        })
        .from(".contact-title", {
          y: 40,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        })
        .from(
          ".contact-form",
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.3",
        )
        .from(
          ".contact-footer",
          {
            opacity: 0,
            duration: 0.5,
          },
          "-=0.2",
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const socials = [
    {
      name: "Instagram",
      href: "https://www.instagram.com/omkardaulatabad/",
    },
    {
      name: "GitHub",
      href: "https://github.com/omkardaulatabad123",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/omkardaulatabad/",
    },
    {
      name: "Discord",
      href: "https://discordapp.com/users/omkardaulatabad",
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="
        min-h-screen
        flex
        flex-col

        bg-[#131313]
        text-[#e5e2e1]

        px-6
        md:px-16
        lg:px-[7%]

        pt-14
        md:pt-16

        pb-6
      "
    >
      {/* =====================================
          MAIN CONTENT
      ====================================== */}

      <div className="flex-1">
        {/* =====================================
            HEADER
        ====================================== */}

        <div
          className="
            flex
            items-start
            justify-between

            mb-10
            md:mb-12
          "
        >
          {/* TITLE */}

          <h2
            className="
              contact-title

              uppercase

              text-[clamp(3rem,5.5vw,5.5rem)]

              font-medium

              tracking-[-0.06em]

              leading-none
            "
          >
            <br />
            <span className="text-[#ff5f2e]">/</span>
            CONTACT
          </h2>

          {/* RIGHT TEXT */}

          <span
            className="
              hidden
              md:block

              mt-4

              text-sm

              text-white/50
            "
          >
            Get in touch
          </span>
        </div>
        <br />

        {/* =====================================
            FORM
        ====================================== */}

        <div
          className="
            contact-form

            w-full
            max-w-[520px]
          "
        >
          <form
            onSubmit={(e) => e.preventDefault()}
            className="
              flex
              flex-col
              gap-5
            "
          >
            {/* =================================
                NAME
            ================================== */}

            <div>
              <label
                className="
                  block

                  mb-2

                  font-mono

                  text-[10px]

                  uppercase

                  tracking-[0.15em]

                  text-[#ff5f2e]
                "
              >
                Name
              </label>

              <input
                type="text"
                placeholder="Your Name"
                className="
                  w-full

                  h-12

                  px-5

                  rounded-xl

                  border
                  border-white/10

                  bg-white/[0.04]

                  outline-none

                  text-sm

                  text-white

                  placeholder:text-white/25

                  transition-all
                  duration-300

                  focus:border-[#ff5f2e]/50

                  focus:bg-white/[0.06]
                "
              />
            </div>

            {/* =================================
                EMAIL
            ================================== */}

            <div>
              <label
                className="
                  block

                  mb-2

                  font-mono

                  text-[10px]

                  uppercase

                  tracking-[0.15em]

                  text-[#ff5f2e]
                "
              >
                Email
              </label>

              <input
                type="email"
                placeholder="your@email.com"
                className="
                  w-full

                  h-12

                  px-5

                  rounded-xl

                  border
                  border-white/10

                  bg-white/[0.04]

                  outline-none

                  text-sm

                  text-white

                  placeholder:text-white/25

                  transition-all
                  duration-300

                  focus:border-[#ff5f2e]/50

                  focus:bg-white/[0.06]
                "
              />
            </div>

            {/* =================================
                PHONE
            ================================== */}

            <div>
              <label
                className="
                  block

                  mb-2

                  font-mono

                  text-[10px]

                  uppercase

                  tracking-[0.15em]

                  text-[#ff5f2e]
                "
              >
                Phone Number
              </label>

              <input
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                className="
                  w-full

                  h-12

                  px-5

                  rounded-xl

                  border
                  border-white/10

                  bg-white/[0.04]

                  outline-none

                  text-sm

                  text-white

                  placeholder:text-white/25

                  transition-all
                  duration-300

                  focus:border-[#ff5f2e]/50

                  focus:bg-white/[0.06]
                "
              />
            </div>

            {/* =================================
                MESSAGE
            ================================== */}

            <div>
              <label
                className="
                  block

                  mb-2

                  font-mono

                  text-[10px]

                  uppercase

                  tracking-[0.15em]

                  text-[#ff5f2e]
                "
              >
                Message
              </label>

              <textarea
                rows="3"
                placeholder="Tell me about your idea..."
                className="
                  w-full

                  px-5
                  py-4

                  rounded-xl

                  border
                  border-white/10

                  bg-white/[0.04]

                  outline-none
                  resize-none

                  text-sm

                  text-white

                  placeholder:text-white/25

                  transition-all
                  duration-300

                  focus:border-[#ff5f2e]/50

                  focus:bg-white/[0.06]
                "
              />
            </div>

            {/* =================================
                SEND BUTTON
            ================================== */}

            <button
              type="submit"
              className="
                w-full

                h-12

                mt-1

                rounded-full

                bg-[#ff5f2e]

                text-white

                text-sm

                font-semibold

                transition-all
                duration-300

                hover:bg-[#ff7045]

                hover:-translate-y-1

                shadow-[0_8px_25px_rgba(255,95,46,0.18)]
              "
            >
              Send Message
              <span className="ml-2">↗</span>
            </button>
          </form>
        </div>
      </div>

      {/* =====================================
          FOOTER
      ====================================== */}

      <footer
        className="
          contact-footer

          mt-auto

          pt-7

          border-t
          border-white/10

          flex
          flex-col

          md:flex-row

          md:items-center

          md:justify-between

          gap-5
        "
      >
        {/* =================================
            BRAND
        ================================== */}

        <div>
          <h3
            className="
              text-2xl

              font-semibold

              tracking-[-0.03em]
            "
          >
            Omkar
            <span className="text-[#ff5f2e]">.</span>
          </h3>

          <p
            className="
              mt-1

              font-mono

              text-[8px]

              uppercase

              tracking-[0.15em]

              text-white/25
            "
          >
            Web Developer · DevOps Learner
          </p>
        </div>

        {/* =================================
            SOCIALS
        ================================== */}

        <div
          className="
            flex
            flex-wrap

            gap-x-6
            gap-y-2
          "
        >
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="
                text-xs

                text-white/45

                transition-colors
                duration-300

                hover:text-[#ff5f2e]
              "
            >
              {social.name}
            </a>
          ))}
        </div>

        {/* =================================
            COPYRIGHT
        ================================== */}

        <p
          className="
            font-mono

            text-[8px]

            tracking-[0.15em]

            text-white/25
          "
        >
          © 2026 OMKAR DAULATABAD
        </p>
      </footer>
    </section>
  );
};

export default Contact;
