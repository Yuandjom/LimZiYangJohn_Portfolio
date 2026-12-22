import { testimonials } from "@/data";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

const Clients = () => {
  return (
    <Section
      id="testimonials"
      label="Kind words"
      title="From people I've worked with."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {testimonials.map((item, i) => (
          <Reveal key={item.name} delay={i * 0.06}>
            <figure className="card flex h-full flex-col p-6 md:p-8">
              <blockquote className="border-l-2 border-accent pl-5 text-[17px] leading-[1.65] text-ink">
                {item.quote}
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-4 pt-8">
                {item.img ? (
                  <img
                    src={item.img}
                    alt=""
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-panel text-[15px] font-semibold text-muted"
                  >
                    {item.name.charAt(0)}
                  </span>
                )}
                <div>
                  <p className="text-[15px] font-medium">{item.name}</p>
                  <p className="text-[14px] text-muted">{item.title}</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Clients;
