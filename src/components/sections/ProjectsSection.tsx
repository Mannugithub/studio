import { SectionWrapper } from "@/components/SectionWrapper";
import { projects } from "@/lib/data";
import { ProjectCard } from "@/components/ProjectCard";

export function ProjectsSection() {
  return (
    <SectionWrapper id="projects" title="Projects" subtitle="A selection of my recent work and personal projects." className="bg-secondary/20">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
}
