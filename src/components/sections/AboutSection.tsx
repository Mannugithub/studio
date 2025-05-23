import { SectionWrapper } from "@/components/SectionWrapper";
import { userProfile } from "@/lib/data";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

export function AboutSection() {
  return (
    <SectionWrapper id="about" title="About Me" className="bg-secondary/20">
      <Card className="overflow-hidden shadow-xl">
        <div className="grid md:grid-cols-5 items-stretch">
          <div className="md:col-span-2">
            <Image
              src={userProfile.aboutImage}
              alt={`${userProfile.name} - About`}
              width={400}
              height={500}
              data-ai-hint="himalayas satellite"
              className="object-cover w-full h-full min-h-[300px] md:min-h-[500px]"
            />
          </div>
          <div className="md:col-span-3">
            <CardContent className="p-6 md:p-10 flex flex-col justify-center h-full">
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8 text-justify">
                {userProfile.bio}
              </p>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-primary mb-3">Connect with me:</h3>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-accent" />
                  <a href={`mailto:${userProfile.email}`} className="text-muted-foreground hover:text-primary transition-colors">{userProfile.email}</a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-accent" />
                  <span className="text-muted-foreground">{userProfile.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Linkedin className="h-5 w-5 text-accent" />
                  <a href={userProfile.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    {userProfile.linkedin.replace('https://www.', '')}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Github className="h-5 w-5 text-accent" />
                  <a href={userProfile.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    {userProfile.github.replace('https://', '')}
                  </a>
                </div>
              </div>
            </CardContent>
          </div>
        </div>
      </Card>
    </SectionWrapper>
  );
}
