import { FiArrowUpRight } from "react-icons/fi";
export default function Footer() {
  return <footer className="site-footer section-wrap"><p>© {new Date().getFullYear()} Ikechukwu Egwim</p><div><a href="https://github.com/iyke-e" target="_blank" rel="noopener noreferrer">GitHub <FiArrowUpRight /></a><a href="https://www.linkedin.com/in/iyke-gp" target="_blank" rel="noopener noreferrer">LinkedIn <FiArrowUpRight /></a><a href="#top">Back to top ↑</a></div></footer>;
}
