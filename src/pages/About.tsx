import { GraduationCap, Code, Brain, Rocket, Download, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const About = () => {
  const interests = [
    { icon: Code, title: "Web Development", description: "Full-stack responsive applications" },
    { icon: Brain, title: "Agentic AI", description: "Building intelligent autonomous agents" },
    { icon: Code, title: "Automation", description: "Workflow optimization & efficiency" },
    { icon: Rocket, title: "Prompt Engineering", description: "Crafting context-aware LLM prompts" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-primary">Me</span>
          </h1>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Bio Section */}
        <div className="max-w-4xl mx-auto mb-16 animate-fade-in">
          <Card className="p-8 shadow-custom-md hover:shadow-custom-lg transition-base">
            <p className="text-lg text-foreground leading-relaxed mb-6">
              I'm <span className="font-semibold text-primary">Pooja Barola</span>, a Computer Science 
              student at <span className="font-semibold">Graphic Era Hill University</span>, currently 
              working as a <span className="font-semibold text-primary">Software Developer</span>.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Passionate Software Developer skilled in web development and AI workflow automation. 
              Experienced in building responsive web apps with React, Node.js, and JavaScript, while 
              leveraging AI tools like n8n and OpenAI APIs to create intelligent, user-centric solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="shadow-custom-md hover:shadow-custom-lg transition-base">
                  <Eye className="mr-2 h-5 w-5" />
                  View Resume
                </Button>
              </a>
              <a href="/resume.pdf" download="Pooja_Barola_Resume.pdf">
                <Button size="lg" variant="outline" className="shadow-custom-md hover:shadow-custom-lg transition-base">
                  <Download className="mr-2 h-5 w-5" />
                  Download
                </Button>
              </a>
            </div>
          </Card>
        </div>

        {/* Education */}
        <div className="max-w-4xl mx-auto mb-16 animate-fade-in-up [animation-delay:200ms]">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <GraduationCap className="h-8 w-8 text-primary" />
            Education
          </h2>
          <Card className="p-8 shadow-custom-md hover:shadow-custom-lg transition-base border-l-4 border-l-primary">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-2">
              <h3 className="text-2xl font-semibold">B.Tech. in Computer Science and Engineering</h3>
              <span className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full font-semibold">
                CGPA: 8.56
              </span>
            </div>
            <p className="text-lg text-muted-foreground mb-2">
              Graphic Era Hill University, Bhimtal
            </p>
            <p className="text-muted-foreground">August 2021 – July 2025</p>
          </Card>
        </div>

        {/* Interests */}
        <div className="max-w-6xl mx-auto animate-fade-in-up [animation-delay:400ms]">
          <h2 className="text-3xl font-bold mb-8 text-center">Areas of Interest</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {interests.map((interest, index) => (
              <Card
                key={index}
                className="p-6 shadow-custom-sm hover:shadow-custom-md transition-base group cursor-pointer"
              >
                <div className="mb-4 inline-flex p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-base">
                  <interest.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{interest.title}</h3>
                <p className="text-muted-foreground">{interest.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
