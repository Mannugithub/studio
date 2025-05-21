import { SectionWrapper } from "@/components/SectionWrapper";
import { experiences, type ExperienceItem } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card">
      <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-3">
        <div className="flex-shrink-0 pt-1">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
            {item.logo || <Briefcase className="h-5 w-5" />}
          </span>
        </div>
        <div className="flex-grow">
          <CardTitle className="text-xl text-primary">{item.role}</CardTitle>
          <CardDescription className="text-md font-medium text-foreground">{item.company}</CardDescription>
          <p className="text-sm text-muted-foreground">{item.period}</p>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="list-disc list-outside space-y-1.5 text-muted-foreground pl-5 text-sm">
          {item.description.map((desc, index) => (
            <li key={index}>{desc}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience" title="Work Experience" subtitle="My professional journey and key accomplishments.">
      <div className="space-y-8">
        {experiences.map((item) => (
          <ExperienceCard key={item.id} item={item} />
        ))}
      </div>
    </SectionWrapper>
  );
}
