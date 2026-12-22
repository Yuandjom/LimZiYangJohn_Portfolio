import Reveal from "./Reveal";

// A page section: small label, heading, then content.
const Section = ({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) => (
  <section id={id} className="border-t border-line">
    <div className="wrap py-16 md:py-24">
      <Reveal>
        <p className="text-[14px] font-semibold text-accent">{label}</p>
        <h2 className="mt-2 max-w-2xl text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] md:text-[36px]">
          {title}
        </h2>
      </Reveal>
      <div className="mt-10 md:mt-12">{children}</div>
    </div>
  </section>
);

export default Section;
