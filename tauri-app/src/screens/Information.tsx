import AppGuide from "../components/information/AppGuide";
import ProjectOverview from "../components/information/ProjectOverview";
import CreatorProfile from "../components/information/CreatorProfile";
import "./Information.css";

export default function Information() {
  return (
    <section className="workspace-view information" aria-labelledby="information-title" tabIndex={0}>
      <ProjectOverview />
      <AppGuide />
      <CreatorProfile />
    </section>
  );
}
