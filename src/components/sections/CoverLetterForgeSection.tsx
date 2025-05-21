"use client";

import { useState, useTransition } from 'react';
import { SectionWrapper } from '@/components/SectionWrapper';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, Wand2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateCoverLetterParagraph } from '@/ai/flows/generate-cover-letter-paragraph';
import type { GenerateCoverLetterParagraphInput } from '@/ai/flows/generate-cover-letter-paragraph';

export function CoverLetterForgeSection() {
  const [portfolioContent, setPortfolioContent] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [generatedParagraph, setGeneratedParagraph] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!portfolioContent.trim() || !jobDescription.trim()) {
      toast({
        title: "Input Required",
        description: "Please provide both portfolio content and a job description.",
        variant: "destructive",
      });
      return;
    }

    setGeneratedParagraph(''); // Clear previous result before new generation
    startTransition(async () => {
      try {
        const input: GenerateCoverLetterParagraphInput = { portfolioContent, jobDescription };
        const result = await generateCoverLetterParagraph(input);
        setGeneratedParagraph(result.coverLetterParagraph);
        toast({
          title: "Paragraph Generated!",
          description: "Your tailored cover letter paragraph is ready.",
          action: (
            <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(result.coverLetterParagraph)}>
              Copy
            </Button>
          )
        });
      } catch (error) {
        console.error("Error generating cover letter paragraph:", error);
        toast({
          title: "Generation Failed",
          description: "Could not generate cover letter paragraph. Please try again.",
          variant: "destructive",
        });
        setGeneratedParagraph('');
      }
    });
  };

  return (
    <SectionWrapper id="cover-letter-forge" title="Cover Letter Forge" subtitle="Let AI craft a compelling cover letter paragraph based on your portfolio and the job.">
      <Card className="shadow-xl bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Wand2 className="h-6 w-6" />
            AI Paragraph Generator
          </CardTitle>
          <CardDescription>
            Input your portfolio highlights and the target job description below. Our AI will craft a compelling opening paragraph for your cover letter.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="portfolioContent" className="text-md font-semibold">Your Portfolio Highlights</Label>
              <Textarea
                id="portfolioContent"
                value={portfolioContent}
                onChange={(e) => setPortfolioContent(e.target.value)}
                placeholder="E.g., Led development of a React-based SaaS platform, skilled in Python and AWS, successfully launched three major projects..."
                rows={6}
                className="text-sm"
                disabled={isPending}
              />
              <p className="text-xs text-muted-foreground">Tip: Focus on achievements and skills relevant to typical job applications.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="jobDescription" className="text-md font-semibold">Target Job Description</Label>
              <Textarea
                id="jobDescription"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the full job description here..."
                rows={6}
                className="text-sm"
                disabled={isPending}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col items-start gap-6 pt-0">
            <Button type="submit" disabled={isPending || !portfolioContent || !jobDescription} className="w-full sm:w-auto text-base py-3 px-6">
              {isPending ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-5 w-5" />
              )}
              Generate Paragraph
            </Button>
            {generatedParagraph && (
              <div className="w-full p-4 border rounded-md bg-primary/5 border-primary/20">
                <h4 className="font-semibold mb-2 text-md text-primary">Generated Paragraph:</h4>
                <p className="text-sm whitespace-pre-wrap leading-relaxed text-foreground">{generatedParagraph}</p>
                <Button variant="outline" size="sm" className="mt-3" onClick={() => navigator.clipboard.writeText(generatedParagraph)}>Copy to Clipboard</Button>
              </div>
            )}
          </CardFooter>
        </form>
      </Card>
    </SectionWrapper>
  );
}
