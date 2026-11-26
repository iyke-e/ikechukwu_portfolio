import Link from "next/link";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="hero section-wrap">
      <h1>
        Mobile software.
        <br />
        <span>Built for real life.</span>
      </h1>
      <div className="hero-bottom">
        <div className="hero-intro">
          <p>
            I’m Ikechukwu Egwim, a mobile developer focused on React Native and
            Flutter. I build clean, reliable iOS and Android apps with clear
            interfaces and solid engineering.
          </p>
          <div className="hero-actions">
            <Link href="#projects" className="solid-link">
              View projects <FiArrowDown />
            </Link>
            <Link href="#contact" className="text-link">
              Let’s talk <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </div>
      <div className="hero-caption">
        <span>React Native / Flutter / iOS &amp; Android</span>
        <span>
          Scroll to explore <FiArrowDown />
        </span>
      </div>
    </section>
  );
}
