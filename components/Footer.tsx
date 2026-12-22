import { FiArrowUpRight, FiMail } from "react-icons/fi";

import { profile, socialMedia } from "@/data";
import Reveal from "./ui/Reveal";

const Footer = () => {
  return (
    <footer id="contact" className="border-t border-line bg-panel">
      <div className="wrap py-20 md:py-24">
        <Reveal>
          <p className="text-[14px] font-semibold text-accent">Contact</p>
          <h2 className="mt-2 text-[36px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[48px]">
            Say hello.
          </h2>
          <p className="mt-4 max-w-xl text-[18px] leading-[1.6] text-muted">
            Happy to chat about platforms, Kubernetes or anything else. Email is
            the best way to reach me.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn-solid">
              <FiMail aria-hidden="true" />
              {profile.email}
            </a>
            {socialMedia.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                {item.name}
                <FiArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
        </Reveal>

        <p className="mt-16 border-t border-line pt-6 text-[14px] text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
