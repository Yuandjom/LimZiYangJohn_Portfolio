"use client";

import { motion } from "framer-motion";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";

import { currentRole, glance, profile, socialMedia } from "@/data";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Soft accent wash behind the intro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[720px] rounded-full bg-accent/10 blur-3xl"
      />

      <div className="wrap relative pb-16 pt-16 md:pb-20 md:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <motion.p
              {...rise(0)}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[13px] text-muted"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-500"
              />
              {currentRole.title} at {currentRole.company}
            </motion.p>

            <motion.h1
              {...rise(0.08)}
              className="mt-6 max-w-3xl text-[38px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[52px] lg:text-[60px]"
            >
              {profile.greeting}{" "}
              <span className="text-muted">{profile.tagline}</span>
            </motion.h1>

            <motion.p
              {...rise(0.16)}
              className="mt-6 max-w-xl text-[18px] leading-[1.6] text-muted"
            >
              {profile.role}
            </motion.p>

            <motion.div
              {...rise(0.24)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href="#experience" className="btn-solid">
                See my experience
                <FiArrowDown aria-hidden="true" />
              </a>
              <a href={`mailto:${profile.email}`} className="btn-outline">
                Email me
              </a>
            </motion.div>

            <motion.ul
              {...rise(0.32)}
              className="mt-8 flex flex-wrap gap-x-6 gap-y-2"
            >
              {socialMedia.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[14px] font-medium text-muted transition-colors hover:text-accent"
                  >
                    {item.name}
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div {...rise(0.2)} className="hidden lg:block">
            <div className="card overflow-hidden p-2 shadow-sm">
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width={300}
                height={300}
                className="aspect-square w-full rounded-lg object-cover"
              />
              <p className="px-2 pb-1.5 pt-3 text-[14px] font-medium">
                {profile.name}
                <span className="font-normal text-muted"> · Singapore</span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* At a glance */}
        <motion.dl
          {...rise(0.4)}
          className="card mt-14 grid divide-y divide-line overflow-hidden sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {glance.map((item, i) => (
            <div
              key={item.value}
              className={`p-6 ${i % 2 === 1 ? "sm:border-l sm:border-line" : ""} ${
                i > 1 ? "sm:border-t sm:border-line lg:border-t-0" : ""
              }`}
            >
              <dt className="text-[19px] font-semibold tracking-[-0.01em]">
                {item.value}
              </dt>
              <dd className="mt-1.5 text-[14px] leading-[1.5] text-muted">
                {item.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
