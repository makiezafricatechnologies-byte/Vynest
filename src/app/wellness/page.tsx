
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Brain, 
  FileText, 
  Lightbulb, 
  HelpCircle, 
  Sparkles, 
  Loader2, 
  Send, 
  HeartPulse, 
  MessageSquare, 
  ShieldAlert,
  Users,
  Lock,
  MessageCircle,
  Stethoscope,
  ChevronLeft
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { Badge } from "@/components/ui/badge";
import { summarizeAcademicText } from "@/ai/flows/summarize-academic-text-flow";
import { getPersonalizedStudyTips } from "@/ai/flows/get-personalized-study-tips";
import { generatePracticeQuestions } from "@/ai/flows/generate-practice-questions";
import { toast } from "@/hooks/use-toast";

type Tool = "summary" | "tips" | "questions" | null;

export default function WellnessPage() {
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState("tools");
  
  // AI Tools State
  const [activeTool, setActiveTool] = useState<Tool>(null);
  const [toolInput, setToolInput] = useState("");
  const [toolLoading, setToolLoading] = useState(false);
  const [toolResult, setToolResult] = useState<any>(null);

  // Peer State
  const [anonPosts, setAnonPosts] = useState([
    { id: 1, content: "Feeling overwhelmed with the final sync deadlines. Anyone else?", likes: 12, comments: 4 },
    { id: 2, content: "Found a great way to balance gigs and learn nodes. DM for tips!", likes: 8, comments: 2 },
  ]);

  const handleAISync = async () => {
    if (!toolInput.trim()) return;
    setToolLoading(true);
    setToolResult(null);
    try {
      let response;
      if (activeTool === "summary") {
        response = await summarizeAcademicText({ academicText: toolInput });
        setToolResult(response.summary);
      } else if (activeTool === "tips") {
        response = await getPersonalizedStudyTips({ subject: toolInput });
        setToolResult(response);
      } else if (activeTool === "questions") {
        response = await generatePracticeQuestions({ studyMaterial: toolInput });
        setToolResult(response.questions);
      }
      toast({ title: "AI Node Synced", description: "Institutional intelligence generated successfully." });
    } catch (e) {
      toast({ variant: "destructive", title: "Sync Failure", description: "AI hub is currently overloaded." });
    } finally {
      setToolLoading(false);
    }
  };

  return (
    <div className="pb-32 bg-slate-50 min-h-screen font-body">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        <div className="pt-10 space-y-3 text-center">
          <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter">Wellness Hub</h1>
          <p className="text-slate-400 font-black uppercase text-xs tracking-[0.4em]">Professional Support for Academic Survivors</p>
        </div>

        <Tabs defaultValue="tools" className="w-full space-y-10" onValueChange={(v) => { setActiveTab(v); setActiveTool(null); setToolResult(null); }}>
          <TabsList className="grid w-full grid-cols-4 h-16 bg-white/50 backdrop-blur rounded-[2rem] p-1 border shadow-sm max-w-4xl mx-auto overflow-x-auto">
            <TabsTrigger value="tools" className="rounded-2xl font-black text-[10px] uppercase tracking-widest flex gap-3">
              <Brain className="h-4 w-4" /> AI Tools
            </TabsTrigger>
            <TabsTrigger value="counseling" className="rounded-2xl font-black text-[10px] uppercase tracking-widest flex gap-3">
              <HeartPulse className="h-4 w-4" /> Counseling
            </TabsTrigger>
            <TabsTrigger value="telemedicine" className="rounded-2xl font-black text-[10px] uppercase tracking-widest flex gap-3">
              <Stethoscope className="h-4 w-4" /> Telemedicine
            </TabsTrigger>
            <TabsTrigger value="peer" className="rounded-2xl font-black text-[10px] uppercase tracking-widest flex gap-3">
              <Users className="h-4 w-4" /> Peer Support
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tools" className="space-y-10">
            {!activeTool ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="rounded-[2.5rem] border-none bg-white p-10 cursor-pointer hover:shadow-2xl transition-all group" onClick={() => setActiveTool("summary")}>
                  <div className="w-20 h-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <FileText className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-black tracking-tight mb-2 uppercase">Smart Summarizer</h3>
                  <p className="text-sm text-slate-400 font-medium">Compress long academic nodes into concise summaries.</p>
                </Card>
                <Card className="rounded-[2.5rem] border-none bg-white p-10 cursor-pointer hover:shadow-2xl transition-all group" onClick={() => setActiveTool("tips")}>
                  <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Lightbulb className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-black tracking-tight mb-2 uppercase">Personalized Tips</h3>
                  <p className="text-sm text-slate-400 font-medium">AI-driven study strategies for your specific course.</p>
                </Card>
                <Card className="rounded-[2.5rem] border-none bg-white p-10 cursor-pointer hover:shadow-2xl transition-all group" onClick={() => setActiveTool("questions")}>
                  <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <HelpCircle className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-black tracking-tight mb-2 uppercase">Practice Quiz</h3>
                  <p className="text-sm text-slate-400 font-medium">Generate questions from your institutional notes.</p>
                </Card>
              </div>
            ) : (
              <Card className="rounded-[3rem] border-none bg-white p-12 shadow-sm max-w-4xl mx-auto space-y-10">
                <div className="flex justify-between items-center">
                   <h3 className="text-3xl font-black uppercase tracking-tight">{activeTool} assistant</h3>
                   <Button variant="ghost" onClick={() => { setActiveTool(null); setToolResult(null); }} className="rounded-xl font-black uppercase text-[10px]">
                     <ChevronLeft className="h-4 w-4 mr-2" /> Back
                   </Button>
                </div>
                
                {toolResult ? (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 shadow-inner">
                      <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
                        <Sparkles className="h-4 w-4 animate-pulse" /> Generated Sync Output
                      </p>
                      {activeTool === "questions" && Array.isArray(toolResult) ? (
                        <div className="space-y-6">
                          {toolResult.map((q, i) => (
                            <div key={i} className="p-6 bg-white rounded-2xl border border-slate-100 font-bold text-slate-700 shadow-sm">
                              {q}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-lg font-medium text-slate-700 leading-relaxed whitespace-pre-wrap">{toolResult}</p>
                      )}
                    </div>
                    <Button onClick={() => setToolResult(null)} className="w-full h-16 rounded-2xl border-2 border-slate-100 text-slate-400 font-black hover:bg-slate-50">GENERATE NEW NODE</Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <Textarea 
                      placeholder={activeTool === "tips" ? "Enter subject or topic..." : "Paste academic text here for synchronization..."}
                      value={toolInput}
                      onChange={(e) => setToolInput(e.target.value)}
                      className="min-h-[200px] rounded-[2rem] bg-slate-50 border-none shadow-inner p-8 font-medium text-lg focus-visible:ring-primary" 
                    />
                    <Button 
                      onClick={handleAISync} 
                      disabled={toolLoading || !toolInput.trim()}
                      className="w-full h-20 rounded-2xl bg-slate-900 text-white font-black text-xs uppercase tracking-widest shadow-xl hover:bg-primary transition-all"
                    >
                      {toolLoading ? <Loader2 className="h-8 w-8 animate-spin" /> : "GENERATE SYNC"}
                    </Button>
                  </div>
                )}
              </Card>
            )}
          </TabsContent>

          <TabsContent value="counseling" className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <Card className="rounded-[3rem] border-none bg-slate-900 text-white p-12 space-y-8 relative overflow-hidden group">
                <div className="relative z-10 space-y-6">
                  <Badge className="bg-primary text-white border-none font-black text-[10px] px-4 py-1.5 uppercase tracking-widest">Confidential Hub</Badge>
                  <h3 className="text-4xl font-black tracking-tighter leading-tight">Scholar Mental Wellness</h3>
                  <p className="text-slate-400 font-medium leading-relaxed">Book a 1-on-1 session with a certified mental health professional specialized in academic synchronization stress.</p>
                  <Button 
                    onClick={() => toast({ title: "Booking Node", description: "Counseling sessions synchronized for verified scholars." })}
                    className="h-16 px-10 rounded-2xl bg-white text-slate-900 font-black shadow-xl hover:bg-primary hover:text-white transition-all"
                  >
                    BOOK SESSION
                  </Button>
                </div>
                <HeartPulse className="absolute -right-10 -bottom-10 h-64 w-64 text-white opacity-5 rotate-12" />
              </Card>
              <Card className="rounded-[3rem] border-none bg-white p-12 space-y-8 shadow-sm border border-slate-100 flex flex-col justify-center">
                <h4 className="text-2xl font-black uppercase tracking-tight">Emergency Protocol</h4>
                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Immediate 24/7 Support Line</p>
                <div className="bg-rose-50 p-8 rounded-[2rem] border border-rose-100 flex items-center justify-between group cursor-pointer hover:bg-rose-500 hover:text-white transition-all">
                   <div className="flex items-center gap-6">
                      <div className="p-4 bg-rose-500 text-white rounded-2xl shadow-xl group-hover:bg-white group-hover:text-rose-500 transition-all">
                        <ShieldAlert className="h-8 w-8" />
                      </div>
                      <span className="text-xl md:text-2xl font-black tracking-tight uppercase leading-none">Hotline: 0800 221 411</span>
                   </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="telemedicine" className="space-y-10">
            <Card className="rounded-[3.5rem] border-none bg-white p-10 md:p-16 text-center space-y-10 shadow-sm border border-slate-100">
              <div className="w-32 h-32 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner border-8 border-white">
                <Stethoscope className="h-16 w-16" />
              </div>
              <div className="space-y-4 max-w-2xl mx-auto">
                <h3 className="text-4xl font-black tracking-tighter uppercase">Institutional Telemedicine</h3>
                <p className="text-slate-400 font-medium leading-relaxed">Chat directly with clinical officers and doctors for non-emergency medical synchronization. Exclusively for verified 2026 scholars.</p>
              </div>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Button className="h-16 px-12 rounded-2xl bg-slate-900 text-white font-black shadow-xl hover:bg-primary transition-all" onClick={() => toast({ title: "Clinical Node", description: "Connecting to clinical officer..." })}>START CONSULTATION</Button>
                <Button variant="outline" className="h-16 px-12 rounded-2xl border-slate-200 font-black">VIEW HISTORY</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="peer" className="space-y-10">
            <div className="max-w-3xl mx-auto space-y-8">
              <Card className="rounded-[2.5rem] border-none bg-slate-900 p-8 shadow-xl">
                 <div className="flex gap-6">
                    <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                       <Lock className="h-6 w-6 text-white/40" />
                    </div>
                    <div className="flex-1 space-y-4">
                       <Textarea placeholder="Share your academic struggle anonymously..." className="min-h-[120px] bg-white/5 border-none text-white rounded-2xl p-6 font-medium focus-visible:ring-primary" />
                       <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                          <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest text-center sm:text-left">Identity Protected via Vynesto Anonymity Node</p>
                          <Button onClick={() => toast({ title: "Post Synced", description: "Anonymous peer broadcast complete." })} className="w-full sm:w-auto h-12 px-8 rounded-xl bg-primary text-white font-black text-[10px] uppercase tracking-widest">POST SYNC</Button>
                       </div>
                    </div>
                 </div>
              </Card>

              <div className="space-y-6 pb-20">
                {anonPosts.map(post => (
                  <Card key={post.id} className="rounded-[2.5rem] border-none bg-white p-10 shadow-sm hover:shadow-xl transition-all group">
                    <div className="space-y-6">
                       <div className="flex justify-between items-start">
                          <Badge className="bg-slate-100 text-slate-400 border-none font-black text-[9px] px-3 py-1 uppercase tracking-widest">Anonymous Scholar</Badge>
                          <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">2h ago</span>
                       </div>
                       <p className="text-lg md:text-xl font-medium text-slate-700 leading-relaxed italic">"{post.content}"</p>
                       <div className="flex gap-8 pt-4 border-t border-slate-50">
                          <button className="flex items-center gap-2 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-rose-500 transition-colors">
                            <MessageSquare className="h-4 w-4" /> {post.comments} Comments
                          </button>
                          <button className="flex items-center gap-2 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-primary transition-colors">
                            <Send className="h-4 w-4" /> {post.likes} Merit Upvotes
                          </button>
                       </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <Navbar />
    </div>
  );
}
