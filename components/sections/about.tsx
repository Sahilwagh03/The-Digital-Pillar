"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { ABOUT_CONTENT } from "@/constants/about";
import {
  aboutHeaderContainerVariants,
  aboutTagVariants,
  aboutWordVariants,
  aboutContentContainerVariants,
  aboutStatementVariants,
  aboutDescriptionVariants,
  aboutCtaVariants,
} from "@/animation/about";

export function About() {
  const { tag, headline, leftStatements, description, cta } = ABOUT_CONTENT;
  const words = headline.split(" ");

  return (
    <section
      id="about"
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white py-12 sm:py-20 lg:py-32 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        className="absolute bottom-10 left-10 w-[350px] h-[200px] bg-[#fdbb11]/5 blur-[120px] rounded-full pointer-events-none -z-0"
        aria-hidden="true"
      />

      <Container size="lg" className="relative z-10">
        {/* Top Grid: Tag & Masked Word-by-Word Headline */}
        <motion.div
          variants={aboutHeaderContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-16 sm:mb-20"
        >
          {/* Eyebrow Tag */}
          <div className="lg:col-span-3 pt-1">
            <motion.span
              variants={aboutTagVariants}
              className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary"
            >
              {tag}
            </motion.span>
          </div>

          {/* Headline Display Text with Word-by-Word Reveal */}
          <div className="lg:col-span-9">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.65rem] font-bold tracking-tight text-white leading-[1.14] sm:leading-[1.18] font-primary text-balance pb-1">
              {words.map((word, idx) => (
                <span key={idx}>
                  <span className="inline-block overflow-hidden pt-0.5 pb-2 -mb-2 mr-[0.25em] last:mr-0 align-top">
                    <motion.span
                      variants={aboutWordVariants}
                      className="inline-block origin-bottom-left"
                    >
                      {word}
                    </motion.span>
                  </span>
                  {idx < words.length - 1 ? " " : ""}
                </span>
              ))}
            </h2>
          </div>
        </motion.div>

        {/* Bottom Grid: Left Statements & Right Description/CTA */}
        <motion.div
          variants={aboutContentContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
        >
          <div className="hidden lg:block lg:col-span-3" />

          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            {/* Left Uppercase Statements with Masked Reveal */}
            <div className="md:col-span-5 flex flex-col space-y-2 sm:space-y-2.5">
              {leftStatements.map((statement, idx) => (
                <span key={idx} className="block overflow-hidden pt-0.5 pb-1.5 -mb-1.5">
                  <motion.span
                    variants={aboutStatementVariants}
                    className="inline-block text-xs sm:text-[0.8125rem] font-medium tracking-[0.18em] sm:tracking-[0.2em] text-neutral-400 uppercase font-primary hover:text-neutral-200 transition-colors"
                  >
                    {statement}
                  </motion.span>
                </span>
              ))}
            </div>

            {/* Right Column: Velvety Blur Fade-in Description & CTA */}
            <div className="md:col-span-7 flex flex-col items-start">
              <motion.p
                variants={aboutDescriptionVariants}
                className="text-sm sm:text-base text-neutral-400 font-normal leading-relaxed mb-8 sm:mb-10 max-w-lg font-primary"
              >
                {description}
              </motion.p>

              <motion.div variants={aboutCtaVariants}>
                <Link
                  href={cta.href}
                  className="group inline-flex items-center gap-2.5 py-2 text-xs sm:text-[0.8125rem] font-semibold tracking-[0.2em] text-[#fdbb11] uppercase font-primary min-h-[44px]"
                >
                  <span className="border-b border-[#fdbb11]/50 pb-0.5 group-hover:border-[#fdbb11] group-hover:text-white transition-colors">
                    {cta.label}
                  </span>
                  <span className="text-sm transition-transform duration-300 group-hover:translate-x-1.5 text-[#fdbb11]">
                    &rarr;
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default About;
