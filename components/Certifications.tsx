import { FaAws, FaShieldAlt } from "react-icons/fa";
import {
  SiCncf,
  SiKubernetes,
  SiNutanix,
  SiNvidia,
  SiRedhat,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";

import { certifications } from "@/data";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

const icons: Record<string, React.ReactNode> = {
  redhat: <SiRedhat />,
  kubernetes: <SiKubernetes />,
  aws: <FaAws />,
  azure: <VscAzure />,
  security: <FaShieldAlt />,
  cncf: <SiCncf />,
  nvidia: <SiNvidia />,
  nutanix: <SiNutanix />,
};

const Certifications = () => {
  return (
    <Section
      id="certifications"
      label="Certifications"
      title="The exams I've sat along the way."
    >
      <Reveal>
        <ul className="grid gap-3 sm:grid-cols-2">
          {certifications.map((cert) => (
            <li key={cert.name} className="card flex items-start gap-4 p-5">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-panel text-[18px] text-ink"
              >
                {icons[cert.icon]}
              </span>
              <div>
                <h3 className="text-[16px] font-medium leading-[1.35]">
                  {cert.name}
                </h3>
                <p className="mt-1 text-[14px] text-muted">
                  {[cert.issuer, cert.issued].filter(Boolean).join(" · ")}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
};

export default Certifications;
