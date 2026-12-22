import { FiArrowUpRight } from "react-icons/fi";

import { currentRole, highlight, workExperience } from "@/data";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

// Company logo, or the company's initial when there is no logo file.
const Logo = ({ src, name }: { src?: string; name: string }) => (
  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-white p-1.5">
    {src ? (
      <img
        src={src}
        alt=""
        loading="lazy"
        className="h-full w-full object-contain"
      />
    ) : (
      <span aria-hidden="true" className="text-[18px] font-semibold text-slate-500">
        {name.charAt(0)}
      </span>
    )}
  </div>
);

const Experience = () => {
  return (
    <Section
      id="experience"
      label="Experience"
      title="Where I've worked so far."
    >
      {/* Current role */}
      <Reveal>
        <article className="card overflow-hidden shadow-sm">
          <div className="p-7 md:p-10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-[14px] font-medium text-accent">
                  {currentRole.period}
                </p>
                <h3 className="mt-3 text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[30px]">
                  {currentRole.title}
                </h3>
                <p className="mt-2 text-[17px] font-medium">
                  {currentRole.company}
                </p>
                <p className="mt-1 text-[15px] text-muted">
                  {[currentRole.team, currentRole.location]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <Logo src={currentRole.thumbnail} name={currentRole.company} />
            </div>

            {currentRole.points.length > 0 && (
              <ul className="mt-8 max-w-3xl space-y-3 text-[16px] leading-[1.6] text-muted">
                {currentRole.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Highlight */}
          <div className="border-t border-line bg-accent-soft p-7 md:p-10">
            <p className="text-[14px] font-medium text-accent">
              Highlight
            </p>
            <h4 className="mt-2 text-[20px] font-semibold tracking-[-0.01em]">
              {highlight.title}
            </h4>
            <p className="mt-2 max-w-3xl text-[16px] leading-[1.6] text-muted">
              {highlight.body}
            </p>
            <a
              href={highlight.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-4"
            >
              {highlight.linkLabel}
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </article>
      </Reveal>

      {/* Internships */}
      <Reveal className="mt-12">
        <h3 className="label">Internships · {workExperience.length}</h3>
        <ul className="mt-4 border-t border-line">
          {workExperience.map((job) => (
            <li
              key={job.id}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-1 border-b border-line py-5 md:grid-cols-[170px_minmax(0,1fr)_auto]"
            >
              <p className="col-span-2 text-[14px] text-muted md:col-span-1">
                {job.period || "—"}
              </p>
              <div className="order-last md:order-none">
                <h4 className="text-[17px] font-medium leading-[1.3]">
                  {job.title}
                </h4>
                <p className="mt-0.5 text-[15px] leading-[1.5] text-muted">
                  {[job.company, job.team].filter(Boolean).join(" · ")}
                </p>
              </div>
              <Logo src={job.thumbnail} name={job.company} />
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
};

export default Experience;
