
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Brain, FileText, Lightbulb, HelpCircle, Sparkles, Loader2, Send } from "lucide-react";
import { summarizeAcademicText } from "@/ai/flows/summarize-academic-text-flow";
import { getPersonalizedStudyTips } from "@/ai/flows/get-personalized-study-tips";
import { generatePracticeQuestions } from "@/ai/flows/generate-practice-questions";

type Tool = "summary" | "tips" | "questions" | null;

export default function WellnessPage() {
  const [activeTool, setActiveTool] = useState<Tool>(null);
  const [input, setInput] = useState("");
  const [course, setCourse] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAction = async () => {
    if (!input && activeTool !== 'tips') return;
    setLoading(true);
    try {
      if (activeTool === "summary") {
        const res = await summarizeAcademicText({ academicText: input });
        setResult(res.summary);
      } else if (activeTool === "tips") {
        const res = await getPersonalizedStudyTips({ course: course || "General" });
        setResult(res);
      } else if (activeTool === "questions") {
        const res = await generatePracticeQuestions({ studyMaterial: input });
        setResult(res.questions);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-24">
      <Header />
      <main className="max-w-screen-xl mx-auto p-4 space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-headline font-bold flex items-center gap-2">
            AI Study Companion <Sparkles className="h-5 w-5 text-primary animate-pulse" />
          </h2>
          <p className="text-muted-foreground">Boost your learning efficiency with advanced AI tools tailored for your courses.</p>
        </div>

        {!activeTool ? (
          <div className="grid grid-cols-1 gap-4">
            <Card className="cursor-pointer hover:border-primary transition-colors border-none shadow-md" onClick={() => setActiveTool("summary")}>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-primary/10 text-primary p-4 rounded-2xl">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Smart Summarizer</h3>
                  <p className="text-sm text-muted-foreground">Turn long articles into concise, key-point summaries.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:border-primary transition-colors border-none shadow-md" onClick={() => setActiveTool("tips")}>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-accent/10 text-accent p-4 rounded-2xl">
                  <Lightbulb className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Personalized Tips</h3>
                  <p className="text-sm text-muted-foreground">Get study strategies specific to your course and level.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:border-primary transition-colors border-none shadow-md" onClick={() => setActiveTool("questions")}>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-secondary p-4 rounded-2xl text-primary">
                  <HelpCircle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Practice Quiz</h3>
                  <p className="text-sm text-muted-foreground">Generate tailored questions from your study materials.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-6">
            <Button variant="ghost" onClick={() => { setActiveTool(null); setResult(null); setInput(""); }} className="mb-2">
              ← Back to Tools
            </Button>
            
            <Card className="border-none shadow-md bg-white">
              <CardHeader>
                <CardTitle className="capitalize">{activeTool === 'questions' ? 'Practice Questions' : activeTool} Assistant</CardTitle>
                <CardDescription>
                  {activeTool === "summary" && "Paste your academic text below to get a smart summary."}
                  {activeTool === "tips" && "Tell us your course to get relevant study strategies."}
                  {activeTool === "questions" && "Paste your study notes to generate practice questions."}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeTool === "tips" ? (
                  <Input 
                    placeholder="Enter your course (e.g. Computer Science)" 
                    value={course} 
                    onChange={(e) => setCourse(e.target.value)}
                    className="h-12 rounded-xl"
                  />
                ) : (
                  <Textarea 
                    placeholder="Paste text here..." 
                    className="min-h-[200px] rounded-xl" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                )}
                <Button className="w-full h-12 rounded-xl text-lg font-bold" onClick={handleAction} disabled={loading}>
                  {loading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <Send className="h-5 w-5 mr-2" />}
                  Generate {activeTool}
                </Button>
              </CardContent>
            </Card>

            {result && (
              <Card className="border-2 border-primary/20 shadow-lg bg-primary/[0.02]">
                <CardHeader>
                  <CardTitle className="text-primary flex items-center gap-2">
                    <Sparkles className="h-5 w-5" /> Your AI Generated Result
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  {Array.isArray(result) ? (
                    <ul className="space-y-3">
                      {result.map((q, i) => (
                        <li key={i} className="bg-white p-3 rounded-lg border border-border shadow-sm flex gap-3">
                          <span className="font-bold text-primary">{i + 1}.</span>
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="whitespace-pre-wrap text-foreground leading-relaxed">
                      {result}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </main>
      <Navbar />
    </div>
  );
}
