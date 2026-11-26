import Hero from "@/components/home/hero/Hero";
import SelectedWork from "@/components/portfolio/SelectedWork";
import Experience from "@/components/home/Experience";
import MyStory from "@/components/about/MyStory";
import ContactForm from "@/components/contact/ContactForm";

export default function Home() {
  return (
    <main>
      <Hero />
      <section id="projects" className="section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Major projects.</h2>
          </div>
          <p>
            Cross-platform mobile apps built with
            <br />
            React Native and Flutter.
          </p>
        </div>
        <SelectedWork featured />
      </section>
      <section id="about" className="section-wrap">
        <MyStory />
      </section>
      <section id="experience" className="section-wrap">
        <Experience />
      </section>
      <section id="contact" className="section-wrap">
        <ContactForm />
      </section>
    </main>
  );
}
