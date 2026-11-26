import { FiArrowUpRight } from "react-icons/fi";

export default function MyStory() {
  return (
    <div className="about-grid">
      <div className="about-heading">
        <p className="eyebrow">About</p>
        <h2>
          Focused on mobile.
          <br />
          Built to ship.
        </h2>
      </div>
      <div className="about-copy">
        <p>
          I’m a mobile developer who ships and maintains production apps with
          React Native and Flutter — owning work from architecture and API
          integration to Google Play and App Store release.
        </p>
        <p>
          With a B.Sc. in Computer Science (FUNAAB) and hands-on experience
          across location-based social apps, news and media platforms, and
          fintech products, I focus on correctness, edge cases, and clean,
          maintainable code.
        </p>
        <div className="about-skills">
          <span>React Native (Expo &amp; CLI)</span>
          <span>Flutter &amp; Riverpod</span>
          <span>Zustand, Redux &amp; Firebase</span>
          <span>API Integration &amp; Store Releases</span>
        </div>
        <a
          className="text-link"
          href="/Ikechukwu_Egwim_cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          View résumé <FiArrowUpRight />
        </a>
      </div>
    </div>
  );
}
