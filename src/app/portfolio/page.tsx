import SelectedWork from "@/components/portfolio/SelectedWork";

export default function Portfolio() {
  return (
    <main className="inner-page">
      <section className="section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected projects</p>
            <h1 className="page-title">The work.</h1>
          </div>
          <p>
            Mobile applications built with
            <br />
            React Native and Flutter.
          </p>
        </div>
        <SelectedWork />
      </section>
    </main>
  );
}
