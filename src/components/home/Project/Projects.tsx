import React from "react";
import PagesHero from "@/components/ui/PagesHero";
import FeaturedProjects from "./FeaturedProjects";

const Projects = () => {
  return (
    <div className="py-10">
      <PagesHero 
        title="Projects." 
        subtitle="A showcase of multi-agent swarm platforms, local on-device mobile AI wrappers, custom HNSW vector databases, and edge CMS personalization routers."
      />

      <FeaturedProjects />
    </div>
  );
};

export default Projects;
