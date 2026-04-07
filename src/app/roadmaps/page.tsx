import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Clock, IndianRupee, ArrowRight } from "lucide-react";

const roadmaps = [
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    slug: "frontend-developer",
    description: "Build beautiful, responsive user interfaces using modern web technologies.",
    category: "Web Development",
    difficulty: "Beginner",
    duration: "6-8 months",
    salary: "₹4-15 LPA",
    skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS"],
    color: "blue",
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    slug: "backend-developer",
    description: "Create robust server-side applications and APIs that power web applications.",
    category: "Web Development",
    difficulty: "Intermediate",
    duration: "8-10 months",
    salary: "₹5-18 LPA",
    skills: ["Node.js", "Python", "SQL", "REST APIs", "Docker", "AWS"],
    color: "green",
  },
  {
    id: "fullstack-developer",
    title: "Full Stack Developer",
    slug: "fullstack-developer",
    description: "Master both frontend and backend to build complete web applications.",
    category: "Web Development",
    difficulty: "Advanced",
    duration: "10-12 months",
    salary: "₹6-20 LPA",
    skills: ["React", "Node.js", "Database", "APIs", "Deployment", "Git"],
    color: "amber",
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    slug: "data-analyst",
    description: "Analyze data to extract insights and help businesses make informed decisions.",
    category: "Data Science",
    difficulty: "Beginner",
    duration: "6-8 months",
    salary: "₹4-12 LPA",
    skills: ["Python", "SQL", "Excel", "Tableau", "Statistics", "Pandas"],
    color: "blue",
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    slug: "data-scientist",
    description: "Use advanced analytics and machine learning to solve complex problems.",
    category: "Data Science",
    difficulty: "Advanced",
    duration: "12-15 months",
    salary: "₹8-25 LPA",
    skills: ["Python", "ML", "Deep Learning", "SQL", "Statistics", "TensorFlow"],
    color: "green",
  },
  {
    id: "devops-engineer",
    title: "DevOps Engineer",
    slug: "devops-engineer",
    description: "Bridge development and operations with automation and cloud infrastructure.",
    category: "DevOps",
    difficulty: "Intermediate",
    duration: "8-10 months",
    salary: "₹6-20 LPA",
    skills: ["Linux", "Docker", "Kubernetes", "CI/CD", "AWS", "Terraform"],
    color: "amber",
  },
  {
    id: "ml-engineer",
    title: "Machine Learning Engineer",
    slug: "ml-engineer",
    description: "Design and deploy ML models at scale for real-world applications.",
    category: "AI/ML",
    difficulty: "Advanced",
    duration: "12-15 months",
    salary: "₹8-25 LPA",
    skills: ["Python", "ML Algorithms", "Deep Learning", "PyTorch", "MLOps", "Cloud"],
    color: "blue",
  },
  {
    id: "mobile-developer",
    title: "Mobile App Developer",
    slug: "mobile-developer",
    description: "Build native and cross-platform mobile applications for iOS and Android.",
    category: "Mobile",
    difficulty: "Intermediate",
    duration: "8-10 months",
    salary: "₹5-18 LPA",
    skills: ["React Native", "Flutter", "iOS", "Android", "Firebase", "APIs"],
    color: "green",
  },
  {
    id: "cloud-engineer",
    title: "Cloud Engineer",
    slug: "cloud-engineer",
    description: "Design and manage cloud infrastructure on AWS, Azure, or GCP.",
    category: "Cloud",
    difficulty: "Intermediate",
    duration: "8-10 months",
    salary: "₹6-20 LPA",
    skills: ["AWS", "Azure", "Networking", "Security", "Terraform", "Kubernetes"],
    color: "amber",
  },
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    slug: "cybersecurity-analyst",
    description: "Protect systems and networks from cyber threats and vulnerabilities.",
    category: "Security",
    difficulty: "Intermediate",
    duration: "10-12 months",
    salary: "₹6-22 LPA",
    skills: ["Network Security", "Ethical Hacking", "SIEM", "Linux", "Python", "Compliance"],
    color: "blue",
  },
];

export default function RoadmapsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Header */}
      <div className="bg-brand-blue text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Career Roadmaps</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Choose your path and follow a structured learning journey designed by industry experts.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-2 mb-8">
          <Button variant="outline" className="rounded-full">All</Button>
          <Button variant="ghost" className="rounded-full">Web Development</Button>
          <Button variant="ghost" className="rounded-full">Data Science</Button>
          <Button variant="ghost" className="rounded-full">DevOps</Button>
          <Button variant="ghost" className="rounded-full">AI/ML</Button>
          <Button variant="ghost" className="rounded-full">Mobile</Button>
          <Button variant="ghost" className="rounded-full">Cloud</Button>
          <Button variant="ghost" className="rounded-full">Security</Button>
        </div>

        {/* Roadmap Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roadmaps.map((roadmap) => (
            <Card key={roadmap.id} className="hover:shadow-lg transition-shadow border-2 hover:border-brand-blue">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-secondary text-brand-blue">
                    {roadmap.category}
                  </span>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    roadmap.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                    roadmap.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {roadmap.difficulty}
                  </span>
                </div>
                <CardTitle className="text-xl">{roadmap.title}</CardTitle>
                <CardDescription>{roadmap.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {roadmap.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <IndianRupee className="h-4 w-4" />
                    {roadmap.salary}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {roadmap.skills.slice(0, 4).map((skill) => (
                    <span key={skill} className="text-xs px-2 py-1 bg-secondary rounded-md">
                      {skill}
                    </span>
                  ))}
                  {roadmap.skills.length > 4 && (
                    <span className="text-xs px-2 py-1 bg-secondary rounded-md">
                      +{roadmap.skills.length - 4} more
                    </span>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" asChild>
                  <Link href={`/roadmaps/${roadmap.slug}`}>
                    View Roadmap <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-secondary/50 rounded-3xl p-12 text-center">
          <BookOpen className="h-16 w-16 text-brand-blue mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Not Sure Which Path to Choose?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Take our career assessment quiz to find the perfect role based on your interests, skills, and goals.
          </p>
          <Button size="lg" asChild>
            <Link href="/dashboard">Take Assessment Quiz</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
