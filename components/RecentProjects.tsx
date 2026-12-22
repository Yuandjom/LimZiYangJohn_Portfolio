import { FiArrowUpRight } from "react-icons/fi";

import { projects } from "@/data";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

const RecentProjects = () => {
  return (
    <Section
      id="projects"
      label="Projects"
      title="A few things I built with teammates."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={(i % 2) * 0.06}>
            <article className="card group flex h-full flex-col overflow-hidden">
              <div className="aspect-[16/9] overflow-hidden border-b border-line bg-white">
                <img
                  src={project.img}
                  alt={`${project.name} preview`}
                  loading="lazy"
                  className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                    project.fit === "contain"
                      ? "object-contain p-6"
                      : "object-cover object-top"
                  }`}
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <p className="label">{project.kind}</p>
                <h3 className="mt-1 text-[22px] font-semibold tracking-[-0.02em]">
                  {project.name}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-muted">
                  {project.des}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    {project.link.includes("github.com")
                      ? "View on GitHub"
                      : "Visit live site"}
                    <span className="sr-only"> for {project.name}</span>
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default RecentProjects;
