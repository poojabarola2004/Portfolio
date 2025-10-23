import { Briefcase, Users, Award } from "lucide-react";
import { Card } from "@/components/ui/card";

const Experience = () => {
  const experiences = [
    {
      role: "Teaching Assistant Intern",
      company: "WeCode",
      period: "August 2023 – June 2024",
      icon: Users,
      achievements: [
        "Mentored 500+ students in front-end web development",
        "Organized coding contests with over 1000 participants",
        "Developed and refined training materials and hackathon initiatives",
      ],
      color: "primary",
    },
    {
      role: "Software Engineer Trainee",
      company: "CodeStore Technologies Pvt. Ltd",
      period: "September 2025 – Present",
      icon: Briefcase,
      achievements: [
        "Gaining hands-on experience in AI workflow automation and agentic AI systems",
        "Designing AI workflows with n8n integrating APIs and web scraping",
        "Building LLM-based intelligent agents for e-commerce and real estate applications",
      ],
      color: "accent",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Professional <span className="text-primary">Experience</span>
          </h1>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
            My journey in AI automation, software engineering, and education
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-5xl mx-auto relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-accent to-primary/20" />

          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative animate-fade-in-up [animation-delay:${index * 200}ms]`}
              >
                <div className="md:grid md:grid-cols-2 md:gap-8 items-center">
                  {/* Left side (odd indexes) */}
                  <div className={index % 2 === 0 ? "md:text-right" : "md:order-2"}>
                    <Card className="p-6 shadow-custom-md hover:shadow-custom-lg transition-base border-l-4 border-l-primary">
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`p-3 rounded-xl ${
                          exp.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                        }`}>
                          <exp.icon className={`h-6 w-6 ${
                            exp.color === "primary" ? "text-primary" : "text-accent"
                          }`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                          <p className="text-lg font-semibold text-primary mb-1">{exp.company}</p>
                          <p className="text-sm text-muted-foreground">{exp.period}</p>
                        </div>
                      </div>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                            <Award className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                    <div className={`w-6 h-6 rounded-full ${
                      exp.color === "primary" ? "bg-primary" : "bg-accent"
                    } border-4 border-background shadow-custom-md`} />
                  </div>

                  {/* Right side (even indexes) */}
                  <div className={index % 2 === 0 ? "md:order-2" : ""} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
