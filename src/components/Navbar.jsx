"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const Navbar = () => {
  const navRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        {
          y: -30,
          opacity: 0,
          scale: 0.92,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          delay: 0.2,
          ease: "power3.out",
        },
      );
    }, navRef);

    return () => ctx.revert();
  }, []);

  const links = [
    {
      name: "About",
      href: "#about",
    },
    {
      name: "Projects",
      href: "#projects",
    },
    {
      name: "Education",
      href: "#education",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ];

  return (
    <nav
      ref={navRef}
      className="
        absolute
        top-5
        left-1/2
        -translate-x-1/2
        z-50

        w-[calc(100%-48px)]
        max-w-[1080px]

        px-4

        rounded-full

        bg-[#151515]/95
        backdrop-blur-md

        border
        border-white/10

        shadow-[0_10px_40px_rgba(0,0,0,0.45)]
      "
    >
      {/* =====================================
          TOP ROW
      ====================================== */}

      <div
        className="
          h-[64px]

          flex
          items-center
          justify-between
        "
      >
        {/* =====================================
            LOGO
        ====================================== */}

        <a
          href="#"
          className="
            shrink-0

            flex
            items-center
            justify-center

            h-[44px]
            px-5

            rounded-full

            font-mono
            text-[12px]
            font-semibold
            tracking-[0.28em]

            text-white

            transition-all
            duration-300

            hover:bg-white/[0.06]
          "
        >
          OMKAR
          <span className="text-[#ff5f2e]">.</span>
        </a>

        {/* =====================================
            DESKTOP NAVIGATION
        ====================================== */}

        <div
          className="
            hidden
            md:flex

            items-center
            justify-center

            gap-3

            h-full

            mx-8
          "
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="
                flex
                items-center
                justify-center

                h-[44px]
                px-4

                rounded-full

                text-[14px]
                whitespace-nowrap

                text-white/55

                transition-all
                duration-300

                hover:bg-white/[0.07]
                hover:text-white
              "
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* =====================================
            LET'S TALK
        ====================================== */}

        <a
          href="#contact"
          className="
            hidden
            md:flex

            shrink-0

            items-center
            justify-center

            h-[44px]
            px-6

            rounded-full

            bg-[#ff5f2e]

            text-white
            text-[14px]
            font-medium

            whitespace-nowrap

            transition-all
            duration-300

            hover:bg-[#ff7045]
            hover:-translate-y-[1px]

            shadow-[0_4px_15px_rgba(255,95,46,0.18)]
          "
        >
          Let's Talk
          <span className="ml-1">↗</span>
        </a>

        {/* =====================================
            MOBILE HAMBURGER
        ====================================== */}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="
            md:hidden

            flex
            items-center
            justify-center

            h-[44px]
            w-[44px]

            rounded-full

            text-white

            transition-all
            duration-300

            hover:bg-white/[0.07]
          "
        >
          <span
            className="
              relative
              block
              h-[14px]
              w-[18px]
            "
          >
            {/* TOP LINE */}

            <span
              className={`
                absolute
                left-0
                top-0

                h-[2px]
                w-full

                bg-white

                transition-all
                duration-300

                ${isOpen ? "translate-y-[6px] rotate-45" : ""}
              `}
            />

            {/* BOTTOM LINE */}

            <span
              className={`
                absolute
                left-0
                bottom-0

                h-[2px]
                w-full

                bg-white

                transition-all
                duration-300

                ${isOpen ? "-translate-y-[6px] -rotate-45" : ""}
              `}
            />
          </span>
        </button>
      </div>

      {/* =====================================
          MOBILE MENU
      ====================================== */}

      <div
        className={`
          md:hidden

          overflow-hidden

          transition-all
          duration-300

          ${isOpen ? "max-h-[280px] pb-4" : "max-h-0"}
        `}
      >
        <div
          className="
            flex
            flex-col
            items-stretch

            gap-2

            px-2
          "
        >
          {/* MOBILE LINKS */}

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="
                flex
                items-center

                h-[44px]

                px-5

                rounded-full

                text-[14px]

                text-white/55

                transition-all
                duration-300

                hover:bg-white/[0.07]
                hover:text-white
              "
            >
              {link.name}
            </a>
          ))}

          {/* MOBILE LET'S TALK */}

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="
              flex
              items-center
              justify-center

              h-[44px]

              px-6
              mt-1

              rounded-full

              bg-[#ff5f2e]

              text-white
              text-[14px]
              font-medium

              whitespace-nowrap

              transition-all
              duration-300

              hover:bg-[#ff7045]
            "
          >
            Let's Talk
            <span className="ml-1">↗</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
