import { competitions, education } from "@/data";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

const Education = () => {
  return (
    <Section
      id="education"
      label="Education"
      title="Where I studied."
    >
      <Reveal>
        <ul className="border-t border-line">
          {education.map((item) => (
            <li
              key={item.school}
              className="grid gap-x-5 gap-y-1 border-b border-line py-6 md:grid-cols-[170px_minmax(0,1fr)]"
            >
              <p className="text-[14px] text-muted md:pt-1">
                {item.period}
              </p>
              <div>
                <h3 className="text-[19px] font-medium leading-[1.3]">
                  {item.school}
                </h3>
                <p className="mt-1 text-[16px] leading-[1.55] text-muted">
                  {item.programme}
                </p>
                {item.notes.length > 0 && (
                  <ul className="mt-3 space-y-1 text-[15px] leading-[1.55] text-ink">
                    {item.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-12">
        <h3 className="label">Hackathons and competitions</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {competitions.map((item) => (
            <li
              key={item.name}
              className="card flex items-baseline justify-between gap-4 p-5"
            >
              <span className="text-[16px] font-medium">{item.name}</span>
              <span className="shrink-0 text-[14px] text-muted">
                {item.result} · {item.year}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
};

export default Education;
