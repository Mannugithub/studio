import { SectionWrapper } from "@/components/SectionWrapper";
import { skills, type SkillItem } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

function SkillCard({ item }: { item: SkillItem }) {
  return (
    <Card className="text-center shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col items-center p-4 h-full bg-card">
      <div className="mb-3 text-primary">
        {item.icon}
      </div>
      <h3 className="text-md font-semibold mb-2 text-foreground flex-grow">{item.name}</h3>
      {item.level && (
        <div className="w-full px-2 mt-auto">
          <Progress value={item.level} className="h-2 bg-primary/20 [&>div]:bg-primary" aria-label={`${item.name} proficiency ${item.level}%`} />
          {/* <p className="text-xs text-muted-foreground mt-1">{item.level}% proficiency</p> */}
        </div>
      )}
    </Card>
  );
}

export function SkillsSection() {
  return (
    <SectionWrapper id="skills" title="Skills" subtitle="Core technologies, tools, and competencies I master.">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6">
        {skills.map((item) => (
          <SkillCard key={item.id} item={item} />
        ))}
      </div>
    </SectionWrapper>
  );
}
