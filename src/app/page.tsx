import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Target, Users, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-brand-blue">
            CareerPath India
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/roadmaps" className="text-muted-foreground hover:text-foreground transition-colors">
              Roadmaps
            </Link>
            <Link href="/companies" className="text-muted-foreground hover:text-foreground transition-colors">
              Companies
            </Link>
            <Link href="/resources" className="text-muted-foreground hover:text-foreground transition-colors">
              Resources
            </Link>
            <Button asChild>
              <Link href="/dashboard">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Your Personalized Path to a{" "}
            <span className="text-brand-blue">Software Career in India</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get step-by-step career roadmaps tailored to your education level, interests, and goals. 
            From campus to corporate – we guide you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/dashboard">
                Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/roadmaps">Explore Roadmaps</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 bg-secondary/30 rounded-3xl my-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive guidance designed specifically for Indian students
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon={<BookOpen className="h-10 w-10 text-brand-blue" />}
            title="Structured Roadmaps"
            description="Phase-wise learning paths with clear milestones and timelines for every tech role."
          />
          <FeatureCard
            icon={<Target className="h-10 w-10 text-brand-green" />}
            title="Goal-Oriented"
            description="Tailored guidance based on whether you want internships, placements, or career switches."
          />
          <FeatureCard
            icon={<Users className="h-10 w-10 text-brand-amber" />}
            title="Company Insights"
            description="Detailed information about top tech companies hiring in India."
          />
          <FeatureCard
            icon={<TrendingUp className="h-10 w-10 text-brand-blue" />}
            title="Progress Tracking"
            description="Monitor your skill development and stay motivated with visual progress indicators."
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg">Three simple steps to your dream career</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <StepCard
            number="1"
            title="Tell Us About Yourself"
            description="Share your education level, interests, and career goals."
          />
          <StepCard
            number="2"
            title="Get Your Roadmap"
            description="Receive a personalized, step-by-step learning path."
          />
          <StepCard
            number="3"
            title="Start Learning"
            description="Follow curated resources, build projects, and track progress."
          />
        </div>
      </section>

      {/* Popular Roles */}
      <section className="container mx-auto px-4 py-20 bg-secondary/30 rounded-3xl my-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Explore Popular Career Paths
          </h2>
          <p className="text-muted-foreground text-lg">Choose from in-demand tech roles</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <RoleCard
            title="Frontend Developer"
            salary="₹4-15 LPA"
            duration="6-8 months"
            category="Web Development"
          />
          <RoleCard
            title="Backend Developer"
            salary="₹5-18 LPA"
            duration="8-10 months"
            category="Web Development"
          />
          <RoleCard
            title="Full Stack Developer"
            salary="₹6-20 LPA"
            duration="10-12 months"
            category="Web Development"
          />
          <RoleCard
            title="Data Analyst"
            salary="₹4-12 LPA"
            duration="6-8 months"
            category="Data Science"
          />
          <RoleCard
            title="DevOps Engineer"
            salary="₹6-20 LPA"
            duration="8-10 months"
            category="DevOps"
          />
          <RoleCard
            title="ML Engineer"
            salary="₹8-25 LPA"
            duration="12-15 months"
            category="AI/ML"
          />
        </div>
        <div className="text-center mt-8">
          <Button variant="outline" size="lg" asChild>
            <Link href="/roadmaps">View All Roles</Link>
          </Button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-brand-blue rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Tech Career?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of students who are already on their path to success.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/dashboard">Create Your Free Account</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-secondary/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">CareerPath India</h3>
              <p className="text-muted-foreground text-sm">
                Empowering Indian students to build successful careers in technology.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/roadmaps" className="hover:text-foreground">Roadmaps</Link></li>
                <li><Link href="/companies" className="hover:text-foreground">Companies</Link></li>
                <li><Link href="/resources" className="hover:text-foreground">Resources</Link></li>
                <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Roles</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/roadmaps/frontend-developer" className="hover:text-foreground">Frontend Developer</Link></li>
                <li><Link href="/roadmaps/backend-developer" className="hover:text-foreground">Backend Developer</Link></li>
                <li><Link href="/roadmaps/data-scientist" className="hover:text-foreground">Data Scientist</Link></li>
                <li><Link href="/roadmaps/devops-engineer" className="hover:text-foreground">DevOps Engineer</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Twitter</a></li>
                <li><a href="#" className="hover:text-foreground">LinkedIn</a></li>
                <li><a href="#" className="hover:text-foreground">Discord</a></li>
                <li><a href="mailto:hello@careerpathindia.com" className="hover:text-foreground">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 CareerPath India. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-background p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

function StepCard({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-brand-blue text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
        {number}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

function RoleCard({ title, salary, duration, category }: { title: string; salary: string; duration: string; category: string }) {
  return (
    <Link href={`/roadmaps/${title.toLowerCase().replace(/\s+/g, '-')}`} className="block">
      <div className="bg-background p-6 rounded-xl shadow-sm border hover:shadow-md hover:border-brand-blue transition-all group">
        <div className="text-xs font-medium text-brand-blue mb-2">{category}</div>
        <h3 className="text-xl font-semibold mb-3 group-hover:text-brand-blue transition-colors">{title}</h3>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{salary}</span>
          <span>{duration}</span>
        </div>
      </div>
    </Link>
  );
}
