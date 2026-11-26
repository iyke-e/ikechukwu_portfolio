"use client";

import Button from "@/components/ui/Button";
import { project, ProjectProp, StackProp } from "@/data/project";
import Image, { StaticImageData } from "next/image";
import React, { useState, useEffect } from "react";
import { LuExternalLink } from "react-icons/lu";
import ProjectDetailModal from "@/components/portfolio/ProjectDetailModal";

interface ProjectCardProps {
  imagebg: string | StaticImageData;
  title: string;
  description: string;
  stack: StackProp[];
  liveUrl: string;
  onOpenDetail?: () => void;
}

export const ProjectCard = ({
  imagebg,
  title,
  description,
  stack,
  liveUrl,
  onOpenDetail,
}: ProjectCardProps) => {
  return (
    <div className="grid md:grid-cols-2 py-14 pad-auto items-center">
      {/* Visual background element wrapper for high-fidelity framer aesthetic */}
      <div className="relative border border-white/10 rounded-2xl overflow-hidden aspect-video w-full group cursor-pointer" onClick={onOpenDetail}>
        <div
          style={{ backgroundImage: `url(${imagebg})` }}
          className="bg-no-repeat bg-center bg-cover h-full w-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all pointer-events-none" />
      </div>

      <div className="py-4 md:pl-10">
        <h2 className="text-3xl font-semibold mb-4 text-white">{title}</h2>
        <p className="text-foreground-secondary text-sm leading-relaxed mb-6">{description}</p>
        <p className="text-foreground-secondary text-xs font-semibold tracking-wider uppercase mb-3 text-white/40">Built with: </p>

        <div className="flex items-center flex-wrap gap-2 mb-8">
          {stack.map((item, index) => (
            <div
              className="flex bg-white/[0.03] border border-white/10 px-3 py-1 rounded-full items-center gap-1.5 transition duration-300 hover:border-white/20"
              key={index}
            >
              {item.icon && (
                <Image
                  src={typeof item.icon === "string" ? item.icon : (item.icon as any).src}
                  width={14}
                  height={14}
                  alt=""
                  className="object-contain"
                />
              )}
              <span className="text-xs text-white/85 font-medium">{item.name}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full">
          <a
            target="_blank"
            href={liveUrl}
            className="flex-1"
          >
            <Button className="flex w-full font-medium justify-center items-center gap-2">
              See Live <LuExternalLink className="w-4 h-4" />
            </Button>
          </a>
          
          {onOpenDetail && (
            <Button
              onClick={onOpenDetail}
              variant="white"
              className="flex-1 font-medium justify-center text-center cursor-pointer"
            >
              Case Study
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

const FeaturedProjects = () => {
  const featured = project.filter((item) => item.featured === true);
  const [openModal, setOpenModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectProp | null>(null);
  const [docBody, setDocBody] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setDocBody(document.body);
  }, []);

  const toggleScroll = (enable?: boolean) => {
    if (!docBody) return;
    docBody.classList.toggle(
      "stop-scroll",
      enable ?? !docBody.classList.contains("stop-scroll")
    );
  };

  const handleOpenModal = (item: ProjectProp) => {
    setSelectedProject(item);
    setOpenModal(true);
    toggleScroll(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    toggleScroll(false);
  };

  return (
    <div className="relative">
      <div>
        {featured.map((item, index) => (
          <div
            key={index}
            className={
              index === featured.length - 1 ? "" : "border-b border-white/5"
            }
          >
            <ProjectCard
              liveUrl={item.liveUrl}
              stack={item.stack}
              title={item.name}
              description={item.description}
              imagebg={item.imageUrl}
              onOpenDetail={() => handleOpenModal(item)}
            />
          </div>
        ))}
      </div>
      <ProjectDetailModal
        isOpen={openModal}
        onClose={handleCloseModal}
        project={selectedProject}
      />
    </div>
  );
};

export default FeaturedProjects;
