import { SectionWrapper } from "@/components/SectionWrapper";
import { educations, type EducationItem } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

function EducationCard({ item }: { item: EducationItem }) {
  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card">
      <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-3">
        <div className="flex-shrink-0 pt-1">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
            <GraduationCap className="h-5 w-5" />
          </span>
        </div>
        <div className="flex-grow">
          <CardTitle className="text-xl text-accent-foreground">{item.degree}</CardTitle>
          <CardDescription className="text-md font-medium text-foreground">{item.institution}</CardDescription>
          <p className="text-sm text-muted-foreground">{item.period}</p>
        </div>
      </CardHeader>
      {item.description && (
        <CardContent>
          <p className="text-sm text-muted-foreground">{item.description}</p>
        </CardContent>
      )}
    </Card>
  );
}

export function EducationSection() {
  return (
    <SectionWrapper id="education" title="Education" subtitle="My academic qualifications and achievements." className="bg-secondary/20">
      <div className="space-y-8">
        {educations.map((item) => (
          <EducationCard key={item.id} item={item} />
        ))}
      </div>
    </SectionWrapper>
  );
}
