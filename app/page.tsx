import Link from "next/link";
import { ArrowRight, Sparkles, Zap, Eye, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-white/10 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Looply</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" className="text-white hover:bg-white/10">
                  Sign In
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button className="gradient-primary text-white">
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="gradient-mesh absolute inset-0 opacity-50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-purple-300 text-sm">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Feedback Experiences</span>
            </div>

            <h1 className="text-5xl sm:text-7xl font-bold text-white leading-tight">
              Feedback that
              <br />
              <span className="text-gradient">feels alive</span>
            </h1>

            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Replace static forms with immersive, brand-adaptive experiences.
              Looply uses AI to create emotional, intelligent feedback journeys
              that respond to sentiment in real-time.
            </p>

            <div className="flex items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="gradient-primary text-white text-lg px-8">
                  Start Creating Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button size="lg" variant="outline" className="text-white border-white/20 hover:bg-white/10">
                  View Demo
                  <Eye className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="glass-dark rounded-2xl p-8 space-y-4 organic-motion hover:scale-105">
              <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white">{feature.title}</h3>
              <p className="text-slate-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-slate-400">
            <p>&copy; 2024 Looply. Built with ❤️ for better feedback.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    icon: <Sparkles className="w-6 h-6 text-white" />,
    title: "Brand Genome Engine",
    description: "Upload your logo and watch as AI generates a living, breathing environment that embodies your brand's personality.",
  },
  {
    icon: <Zap className="w-6 h-6 text-white" />,
    title: "Sentiment-Reactive Visuals",
    description: "The experience adapts in real-time to user emotions—colors shift, particles respond, creating empathetic connections.",
  },
  {
    icon: <Heart className="w-6 h-6 text-white" />,
    title: "Single-Prompt Creation",
    description: "Describe your feedback need in plain language. Our AI builds the entire experience, complete with logic and design.",
  },
];
