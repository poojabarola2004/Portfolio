import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Code2, Sparkles, Cpu, Download, Eye } from "lucide-react";
import profileImage from "@/assets/profile-pooja.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(230_70%_50%/0.1),transparent_50%),radial-gradient(circle_at_70%_50%,hsl(270_70%_60%/0.1),transparent_50%)]" />
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="animate-fade-in-up space-y-6">
              <div className="inline-block">
                <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
                  Welcome to my portfolio
                </span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Hi, I'm{" "}
                <span className="text-primary">
                  Pooja Barola
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground font-medium">
                Software Developer
              </p>
              
              <p className="text-lg text-muted-foreground max-w-xl">
                Passionate Software Developer skilled in web development and AI workflow automation. 
                Experienced in building responsive web apps with React, Node.js, and JavaScript, while 
                leveraging AI tools like n8n and OpenAI APIs to create intelligent, user-centric solutions.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/projects">
                  <Button size="lg" className="shadow-custom-md hover:shadow-custom-lg transition-base group">
                    View Projects
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="shadow-custom-sm hover:shadow-custom-md transition-base">
                    Contact Me
                  </Button>
                </Link>
              </div>
              
              <div className="flex flex-wrap gap-3 pt-4">
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="secondary" className="shadow-custom-sm hover:shadow-custom-md transition-base">
                    <Eye className="mr-2 h-4 w-4" />
                    View Resume
                  </Button>
                </a>
                <a href="/resume.pdf" download="Pooja_Barola_Resume.pdf">
                  <Button size="lg" variant="outline" className="shadow-custom-sm hover:shadow-custom-md transition-base">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </a>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">8.56</div>
                  <div className="text-sm text-muted-foreground">CGPA</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Students Mentored</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">10+</div>
                  <div className="text-sm text-muted-foreground">Projects</div>
                </div>
              </div>
            </div>
            
            {/* Profile Image */}
            <div className="relative animate-fade-in">
              <div className="relative w-full max-w-md mx-auto">
                <div className="absolute inset-0 gradient-primary blur-3xl opacity-20 animate-float" />
                <div className="relative rounded-3xl overflow-hidden shadow-custom-lg border-4 border-background">
                  <img
                    src={profileImage}
                    alt="Pooja Barola"
                    className="w-full h-auto object-cover"
                  />
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-6 -right-6 bg-card p-4 rounded-2xl shadow-custom-md animate-float border border-border">
                  <Code2 className="h-8 w-8 text-primary" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-2xl shadow-custom-md animate-float [animation-delay:1s] border border-border">
                  <Sparkles className="h-8 w-8 text-accent" />
                </div>
                <div className="absolute top-1/2 -right-8 bg-card p-4 rounded-2xl shadow-custom-md animate-float [animation-delay:2s] border border-border">
                  <Cpu className="h-8 w-8 text-primary-light" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
