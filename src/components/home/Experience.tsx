import { experiences } from "@/data/experiences";

export default function Experience() {
  return (
    <>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Experience</p>
          <h2>Along the way.</h2>
        </div>
        <p>
          Different teams.
          <br />A shared focus on building well.
        </p>
      </div>
      <div className="experience-list">
        {experiences.map((item) => (
          <article key={item.company} className="experience-row">
            <p className="experience-date">{item.year}</p>
            <div>
              <h3>{item.role}</h3>
              <p>{item.company}</p>
            </div>
            <span className="experience-type">{item.type}</span>
          </article>
        ))}
      </div>
    </>
  );
}
