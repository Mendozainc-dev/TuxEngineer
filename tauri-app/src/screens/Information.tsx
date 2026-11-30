import ProjectOverview from "../components/information/ProjectOverview";
import "./Information.css";

export default function Information() {
  return (
    <section className="information" aria-labelledby="information-title">
      <ProjectOverview />
    </section>
  );
}
