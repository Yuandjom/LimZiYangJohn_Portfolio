import { profile, skillGroups } from "@/data";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

const AboutMe = () => {
  return (
    <Section id="about" label="About" title="The short version.">
      <Reveal>
        <div className="max-w-2xl space-y-5 text-[18px] leading-[1.65] text-muted">
          {profile.about.map((paragraph, i) => (
            <p key={i} className={i === 0 ? "text-ink" : undefined}>
              {paragraph}
            </p>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-12">
        <h3 className="label">What I work with</h3>
        <dl className="mt-4 border-t border-line">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="grid gap-3 border-b border-line py-5 sm:grid-cols-[180px_1fr] sm:items-baseline"
            >
              <dt className="text-[15px] font-medium">{group.title}</dt>
              <dd className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
};

export default AboutMe;
