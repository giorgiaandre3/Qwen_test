import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Clock, IndianRupee, BookOpen, Code, CheckCircle, PlayCircle } from "lucide-react";

// Sample roadmap data - in production this would come from the database
const roadmaps: Record<string, any> = {
  "frontend-developer": {
    title: "Frontend Developer",
    slug: "frontend-developer",
    description: "Build beautiful, responsive user interfaces using modern web technologies like React, TypeScript, and Tailwind CSS.",
    category: "Web Development",
    difficulty: "Beginner",
    duration: "6-8 months",
    salary: "₹4-15 LPA",
    skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Next.js", "Git"],
    phases: [
      {
        name: "Foundation",
        duration: "4-6 weeks",
        description: "Learn the basics of web development",
        skills: [
          { name: "HTML5", completed: false },
          { name: "CSS3", completed: false },
          { name: "JavaScript Basics", completed: false },
          { name: "Git & GitHub", completed: false },
        ],
        resources: [
          { title: "HTML & CSS Crash Course", type: "Video", url: "#", free: true },
          { title: "JavaScript.info", type: "Course", url: "#", free: true },
          { title: "FreeCodeCamp Responsive Web Design", type: "Course", url: "#", free: true },
        ],
        projects: [
          { title: "Personal Portfolio Website", difficulty: "Easy" },
          { title: "Landing Page Clone", difficulty: "Easy" },
        ],
      },
      {
        name: "Intermediate",
        duration: "8-10 weeks",
        description: "Master modern JavaScript and React",
        skills: [
          { name: "Advanced JavaScript", completed: false },
          { name: "React Fundamentals", completed: false },
          { name: "React Hooks", completed: false },
          { name: "State Management", completed: false },
        ],
        resources: [
          { title: "React Official Documentation", type: "Documentation", url: "#", free: true },
          { title: "Epic React by Kent C. Dodds", type: "Course", url: "#", free: false },
          { title: "JavaScript: The Good Parts", type: "Book", url: "#", free: false },
        ],
        projects: [
          { title: "Todo App with React", difficulty: "Medium" },
          { title: "Weather Dashboard", difficulty: "Medium" },
          { title: "E-commerce Product Page", difficulty: "Medium" },
        ],
      },
      {
        name: "Advanced",
        duration: "8-10 weeks",
        description: "Learn TypeScript and advanced React patterns",
        skills: [
          { name: "TypeScript", completed: false },
          { name: "Next.js", completed: false },
          { name: "Testing (Jest, RTL)", completed: false },
          { name: "Performance Optimization", completed: false },
        ],
        resources: [
          { title: "TypeScript Handbook", type: "Documentation", url: "#", free: true },
          { title: "Next.js Documentation", type: "Documentation", url: "#", free: true },
          { title: "Testing JavaScript Course", type: "Course", url: "#", free: false },
        ],
        projects: [
          { title: "Full Blog Platform with Next.js", difficulty: "Hard" },
          { title: "Real-time Chat Application", difficulty: "Hard" },
          { title: "SaaS Dashboard", difficulty: "Hard" },
        ],
      },
    ],
    companies: [
      { name: "Google", type: "Product", package: "₹20-50 LPA" },
      { name: "Microsoft", type: "Product", package: "₹18-45 LPA" },
      { name: "Amazon", type: "Product", package: "₹15-40 LPA" },
      { name: "Flipkart", type: "Product", package: "₹12-30 LPA" },
      { name: "Razorpay", type: "Startup", package: "₹10-25 LPA" },
      { name: "Swiggy", type: "Startup", package: "₹8-20 LPA" },
    ],
    interviewPrep: {
      topics: [
        "HTML Semantics & Accessibility",
        "CSS Layouts (Flexbox, Grid)",
        "JavaScript Closures & Prototypes",
        "React Component Lifecycle",
        "State Management Patterns",
        "Performance Optimization",
        "System Design for Frontend",
      ],
      commonQuestions: [
        "Explain the virtual DOM and how it works.",
        "What are React hooks? Explain useState and useEffect.",
        "How do you optimize a slow React application?",
        "Difference between let, const, and var.",
        "Explain event delegation in JavaScript.",
      ],
    },
  },
};

export default function RoadmapDetailPage({ params }: { params: { slug: string } }) {
  const roadmap = roadmaps[params.slug];

  if (!roadmap) {
    notFound();
  }

  // Calculate overall progress
  const totalSkills = roadmap.phases.reduce((acc: number, phase: any) => acc + phase.skills.length, 0);
  const completedSkills = roadmap.phases.reduce((acc: number, phase: any) => 
    acc + phase.skills.filter((s: any) => s.completed).length, 0
  );
  const progress = Math.round((completedSkills / totalSkills) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-4">
        <Link href="/roadmaps">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Back to Roadmaps
          </Button>
        </Link>
      </div>

      {/* Header */}
      <div className="bg-brand-blue text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/20">
              {roadmap.category}
            </span>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/20">
              {roadmap.difficulty}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{roadmap.title}</h1>
          <p className="text-xl opacity-90 max-w-3xl mb-6">{roadmap.description}</p>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>{roadmap.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <IndianRupee className="h-5 w-5" />
              <span>{roadmap.salary}</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              <span>{totalSkills} Skills</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="container mx-auto px-4 py-6">
        <div className="bg-background rounded-lg p-4 border shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold">Your Progress</span>
            <span className="text-muted-foreground">{progress}% Complete</span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 grid lg:grid-cols-3 gap-8">
        {/* Phases */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold mb-6">Learning Path</h2>
          {roadmap.phases.map((phase: any, index: number) => (
            <Card key={phase.name} className="border-2">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-sm text-brand-blue font-medium mb-1">Phase {index + 1}</div>
                    <CardTitle className="text-xl">{phase.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-2">
                      <Clock className="h-4 w-4" />
                      {phase.duration} • {phase.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Skills */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-brand-blue" />
                    Skills to Master
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {phase.skills.map((skill: any) => (
                      <div
                        key={skill.name}
                        className={`flex items-center gap-2 p-3 rounded-lg border ${
                          skill.completed ? 'bg-green-50 border-green-200' : 'bg-secondary/50'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded border flex items-center justify-center ${
                            skill.completed ? 'bg-green-500 border-green-500' : 'border-muted-foreground'
                          }`}
                        >
                          {skill.completed && <CheckCircle className="h-3 w-3 text-white" />}
                        </div>
                        <span className={skill.completed ? 'line-through text-muted-foreground' : ''}>
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Resources */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <PlayCircle className="h-4 w-4 text-brand-blue" />
                    Recommended Resources
                  </h3>
                  <div className="space-y-2">
                    {phase.resources.map((resource: any) => (
                      <a
                        key={resource.title}
                        href={resource.url}
                        className="flex justify-between items-center p-3 rounded-lg border hover:bg-secondary/50 transition-colors"
                      >
                        <div>
                          <div className="font-medium">{resource.title}</div>
                          <div className="text-sm text-muted-foreground">{resource.type}</div>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded ${
                          resource.free ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {resource.free ? 'Free' : 'Paid'}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Code className="h-4 w-4 text-brand-blue" />
                    Build Projects
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {phase.projects.map((project: any) => (
                      <div
                        key={project.title}
                        className="p-4 rounded-lg border bg-secondary/30 hover:border-brand-blue transition-colors cursor-pointer"
                      >
                        <div className="font-medium mb-1">{project.title}</div>
                        <span className={`text-xs px-2 py-1 rounded ${
                          project.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                          project.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {project.difficulty}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Top Companies */}
          <Card>
            <CardHeader>
              <CardTitle>Top Hiring Companies</CardTitle>
              <CardDescription>Companies that hire for this role</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {roadmap.companies.map((company: any) => (
                  <div key={company.name} className="flex justify-between items-center p-3 rounded-lg border">
                    <div>
                      <div className="font-medium">{company.name}</div>
                      <div className="text-xs text-muted-foreground">{company.type}</div>
                    </div>
                    <div className="text-sm font-semibold text-brand-blue">{company.package}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Interview Prep */}
          <Card>
            <CardHeader>
              <CardTitle>Interview Preparation</CardTitle>
              <CardDescription>Key topics to focus on</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <div className="font-medium mb-2 text-sm">Important Topics:</div>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    {roadmap.interviewPrep.topics.slice(0, 5).map((topic: string) => (
                      <li key={topic} className="flex items-start gap-2">
                        <span className="text-brand-blue">•</span>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button className="w-full" asChild>
                  <Link href="/interview-prep">View All Questions</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <Card className="bg-brand-blue text-white border-brand-blue">
            <CardContent className="pt-6">
              <h3 className="font-bold text-lg mb-2">Start Your Journey</h3>
              <p className="text-sm opacity-90 mb-4">
                Create an account to track your progress and get personalized recommendations.
              </p>
              <Button variant="secondary" className="w-full" asChild>
                <Link href="/dashboard">Get Started Free</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
