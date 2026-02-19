
"use client";

import { Header } from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { GraduationCap, PlayCircle, BookOpen, Award, Clock, Star, ChevronRight, Zap } from "lucide-react";

const COURSES = [
  { 
    id: "c1", 
    title: "Vynesto Tech: Web Synchronization", 
    instructor: "Eng. Mark Z.", 
    level: "Intermediate", 
    students: "1.2k", 
    duration: "12 Hours",
    progress: 45,
    img: "https://picsum.photos/seed/learn1/800/400"
  },
  { 
    id: "c2", 
    title: "Financial Literacy for Scholars", 
    instructor: "CEO Hon. Ezra Maina", 
    level: "Beginner", 
    students: "5k+", 
    duration: "4 Hours",
    progress: 0,
    img: "https://picsum.photos/seed/learn2/800/400"
  },
  { 
    id: "c3", 
    title: "AI Ethics & Global Sync", 
    instructor: "Dr. Elena V.", 
    level: "Advanced", 
    students: "800", 
    duration: "8 Hours",
    progress: 10,
    img: "https://picsum.photos/seed/learn3/800/400"
  }
];

export default function LearnPage() {
  return (
    <div className="pb-32 bg-slate-50 min-h-screen font-body">
      <Header />
      <main className="max-w-screen-xl mx-auto p-6 space-y-12">
        <div className="pt-10 space-y-3">
          <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter">Learn Hub</h1>
          <p className="text-slate-400 font-black uppercase text-xs tracking-[0.4em]">Master the 2026 Academic Core & Earn Certificates</p>
        </div>

        {/* Featured Course */}
        <section>
          <Card className="rounded-[3.5rem] border-none bg-slate-900 text-white overflow-hidden shadow-2xl relative group">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 relative h-64 md:h-auto overflow-hidden">
                <img src="https://picsum.photos/seed/academy/1200/800" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms] opacity-60" alt="Academy" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-transparent to-transparent" />
              </div>
              <CardContent className="md:w-1/2 p-12 space-y-8 relative z-10 flex flex-col justify-center">
                <Badge className="bg-primary text-white w-fit px-4 py-1.5 font-black text-[10px] tracking-widest uppercase">Specialization Node</Badge>
                <div className="space-y-4">
                  <h2 className="text-5xl font-black tracking-tighter leading-tight">Professional Sync Masterclass</h2>
                  <p className="text-slate-400 font-medium leading-relaxed">Unlock the secrets of institutional leadership with CEO Hon. Ezra Maina. Learn how to navigate the complex nodes of 2026.</p>
                </div>
                <div className="flex gap-6 items-center">
                  <Button className="h-16 px-10 rounded-2xl bg-white text-slate-900 font-black hover:bg-primary hover:text-white transition-all shadow-xl">START LEARNING</Button>
                  <div className="flex items-center gap-3 font-black text-amber-500 uppercase text-[10px] tracking-widest">
                    <Star className="h-5 w-5 fill-current" /> 4.9 RATING
                  </div>
                </div>
              </CardContent>
            </div>
            <Award className="absolute -right-20 -bottom-20 w-80 h-80 text-white opacity-5 rotate-12" />
          </Card>
        </section>

        {/* Course Grid */}
        <section className="space-y-8">
          <div className="flex justify-between items-end px-2">
            <h3 className="text-3xl font-black uppercase tracking-tight">Active Courses</h3>
            <span className="text-primary font-black text-xs uppercase tracking-widest cursor-pointer hover:underline">View Transcript</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {COURSES.map((course) => (
              <Card key={course.id} className="rounded-[3rem] border-none bg-white shadow-sm overflow-hidden group hover:shadow-2xl transition-all duration-700">
                <div className="relative aspect-video overflow-hidden">
                  <img src={course.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={course.title} />
                  <div className="absolute top-6 left-6">
                    <Badge className="bg-white/95 text-slate-900 font-black px-4 py-1.5 shadow-xl rounded-xl text-[9px] uppercase tracking-widest">{course.level}</Badge>
                  </div>
                </div>
                <CardContent className="p-8 space-y-6">
                  <div className="space-y-2">
                    <h4 className="text-2xl font-black tracking-tight leading-tight line-clamp-1">{course.title}</h4>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Instructor: {course.instructor}</p>
                  </div>
                  
                  <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <span className="flex items-center gap-2"><Clock className="h-4 w-4" /> {course.duration}</span>
                    <span className="flex items-center gap-2"><BookOpen className="h-4 w-4" /> {course.students} Scholars</span>
                  </div>

                  {course.progress > 0 ? (
                    <div className="space-y-3">
                      <div className="flex justify-between text-[10px] font-black text-primary uppercase tracking-widest">
                        <span>Current Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                  ) : null}

                  <Button className="w-full h-14 rounded-2xl bg-slate-900 text-white font-black text-xs uppercase tracking-widest shadow-lg hover:bg-primary transition-all">
                    {course.progress > 0 ? "RESUME MODULE" : "ENROLL IN COURSE"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Certificate Section */}
        <section className="pb-20">
          <Card className="rounded-[4rem] border-4 border-dashed border-slate-200 bg-white p-16 text-center space-y-8 group hover:border-primary transition-all duration-500">
            <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mx-auto shadow-inner group-hover:bg-primary/10 transition-colors">
              <Award className="h-16 w-16 text-slate-300 group-hover:text-primary transition-colors" />
            </div>
            <div className="space-y-3">
              <h3 className="text-4xl font-black tracking-tighter">Your Digital Transcript</h3>
              <p className="text-slate-400 font-medium max-w-lg mx-auto leading-relaxed">Complete courses to earn institutional certificates verified on the Vynesto blockchain protocol.</p>
            </div>
            <Button variant="outline" className="h-14 px-10 rounded-2xl border-slate-200 font-black text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
              Claim Certificates
            </Button>
          </Card>
        </section>
      </main>
      <Navbar />
    </div>
  );
}
