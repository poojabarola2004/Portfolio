import { Workflow, Sparkles, Code2, Bot, Database, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Code2,
      title: "Web Development",
      description: "Designing responsive, dynamic web applications using modern frameworks and technologies like React, Node.js, and Bootstrap.",
      features: ["Full-Stack Development", "Responsive Design", "React & Node.js", "Database Integration"],
      color: "primary",
    },
    {
      icon: Workflow,
      title: "AI Workflow Automation",
      description: "Building automated AI pipelines using n8n and API integration to streamline complex business processes and improve operational efficiency.",
      features: ["n8n Workflow Design", "API Integration", "Process Automation", "Scalable Solutions"],
      color: "accent",
    },
    {
      icon: Sparkles,
      title: "Prompt Engineering & LLM Optimization",
      description: "Crafting context-aware prompts for accurate model responses, optimizing LLM performance for specific use cases and applications.",
      features: ["Prompt Design", "Model Fine-tuning", "Context Optimization", "Response Accuracy"],
      color: "primary",
    },
    {
      icon: Bot,
      title: "Intelligent Agent Development",
      description: "Creating LLM-based autonomous agents for e-commerce, real estate, and other domains that can make intelligent decisions.",
      features: ["Agentic AI", "Web Scraping", "Decision Making", "Multi-Domain Support"],
      color: "accent",
    },
    {
      icon: Database,
      title: "Data Processing & Integration",
      description: "Implementing efficient data pipelines, ETL processes, and seamless integration between multiple data sources and systems.",
      features: ["ETL Pipelines", "Data Integration", "API Development", "Database Design"],
      color: "primary",
    },
    {
      icon: Zap,
      title: "Process Optimization",
      description: "Analyzing and optimizing existing workflows to improve efficiency, reduce costs, and enhance overall system performance.",
      features: ["Workflow Analysis", "Performance Tuning", "Cost Reduction", "Efficiency Gains"],
      color: "accent",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-primary">Services</span>
          </h1>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
            Specialized expertise in web development, AI automation, and intelligent systems
          </p>
        </div>

        {/* Services Grid */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`p-8 shadow-custom-md hover:shadow-custom-lg transition-base group animate-fade-in-up [animation-delay:${index * 100}ms] cursor-pointer border-t-4 ${
                service.color === "primary" ? "border-t-primary" : "border-t-accent"
              }`}
            >
              <div className={`inline-flex p-4 rounded-2xl mb-6 ${
                service.color === "primary"
                  ? "bg-primary/10 group-hover:bg-primary/20"
                  : "bg-accent/10 group-hover:bg-accent/20"
              } transition-base`}>
                <service.icon className={`h-8 w-8 ${
                  service.color === "primary" ? "text-primary" : "text-accent"
                }`} />
              </div>
              
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      service.color === "primary" ? "bg-primary" : "bg-accent"
                    }`} />
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;