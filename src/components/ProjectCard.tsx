import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '@/lib/data';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full bg-card">
      <CardHeader className="p-0 relative">
        <Image
          src={project.imageUrl}
          alt={project.title}
          width={600}
          height={350} // Adjusted height for better aspect ratio
          data-ai-hint={project.dataAiHint}
          className="object-cover w-full h-56 md:h-64" // Responsive height
        />
      </CardHeader>
      <CardContent className="p-6 flex-grow flex flex-col">
        <CardTitle className="text-xl mb-2 text-primary">{project.title}</CardTitle>
        <CardDescription className="text-muted-foreground mb-4 text-sm flex-grow text-justify">{project.description}</CardDescription>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-6 bg-muted/20 flex justify-end gap-3 border-t">
        {project.liveLink && (
          <Button variant="outline" size="sm" asChild>
            <Link href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-primary border-primary hover:bg-primary/10">
              <ExternalLink className="mr-2 h-4 w-4" />
              Live Demo
            </Link>
          </Button>
        )}
        {project.repoLink && (
          <Button variant="outline" size="sm" asChild>
            <Link href={project.repoLink} target="_blank" rel="noopener noreferrer" className="text-primary border-primary hover:bg-primary/10">
              <Github className="mr-2 h-4 w-4" />
              Source
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
