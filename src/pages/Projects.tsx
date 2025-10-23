import { ExternalLink, Github } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "Online Compiler",
      description: "In-browser coding platform for interview prep with integrated compilers supporting multiple programming languages. Built with React and CodeMirror for a seamless development experience.",
      tech: ["React", "CodeMirror", "Node.js", "Express"],
      github: "https://github.com/poojabarola2004",
      color: "primary",
    },
    {
      title: "Real-Time Chat Application",
      description: "Built a real-time chat application using React and Firebase, featuring a well-designed user interface for seamless communication.",
      tech: ["React", "Firebase", "Real-time DB", "Authentication"],
      github: "https://github.com/poojabarola2004",
      color: "accent",
    },
    {
      title: "Tourism & Traveling Website",
      description: "Full-stack PHP & MySQL travel platform with responsive design and user authentication. Features include booking systems, destination guides, and user reviews.",
      tech: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
      github: "https://github.com/poojabarola2004",
      color: "primary",
    },
    {
      title: "Real Estate AI Recommendation Agent",
      description: "Built an AI agent to scrape real estate data, filter properties by budget/location, and generate personalized suggestions via n8n workflows.",
      tech: ["n8n", "LLM", "API Integration", "AI", "Web Scraping"],
      github: "https://github.com/poojabarola2004",
      color: "accent",
    },
    {
      title: "Face Recognition Attendance System",
      description: "Created a system to identify human faces using machine learning, automatically marking attendance by recording the name and time in an Excel sheet.",
      tech: ["OpenCV", "Dlib", "NumPy", "Face Recognition", "ML"],
      github: "https://github.com/poojabarola2004",
      color: "primary",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-primary">Projects</span>
          </h1>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
            A showcase of my work in AI automation, web development, and intelligent systems
          </p>
        </div>

        {/* Projects Grid */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`p-8 shadow-custom-md hover:shadow-custom-lg transition-base group animate-fade-in-up [animation-delay:${index * 100}ms] border-t-4 ${
                project.color === "primary" ? "border-t-primary" : "border-t-accent"
              }`}
            >
              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-base">
                {project.title}
              </h3>
              
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1 text-sm rounded-full ${
                      project.color === "primary"
                        ? "bg-primary/10 text-primary"
                        : "bg-accent/10 text-accent"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-3">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="outline"
                    size="sm"
                    className="group/btn"
                  >
                    <Github className="h-4 w-4 mr-2" />
                    View Code
                    <ExternalLink className="h-3 w-3 ml-2 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                  </Button>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
