import { useRoute, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ArrowLeft, ExternalLink, Github, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { getProject } from "@/lib/data";

export default function ProjectDetail() {
  const [, params] = useRoute("/project/:id");
  const [, navigate] = useLocation();
  const projectId = params?.id || "";
  const project = getProject(projectId);
  const [showGif, setShowGif] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setShowGif(false);
    if (project) {
      document.title = `${project.title} | Emerson Mesquita`;
    } else {
      document.title = "Projeto não encontrado | Emerson Mesquita";
    }
  }, [projectId, project]);

  const handleBackToProjects = () => {
    navigate("/");
    setTimeout(() => {
      const el = document.querySelector("#projects");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 pt-16">
          <div className="text-center max-w-md">
            <p className="font-mono text-sm text-primary mb-2">404</p>
            <h1 className="text-3xl font-bold mb-3">Projeto não encontrado</h1>
            <p className="text-muted-foreground mb-8">
              O projeto que você tentou acessar não existe ou foi removido.
            </p>
            <Button onClick={handleBackToProjects} data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar para Projetos
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <Button
            variant="ghost"
            className="mb-8 -ml-2"
            onClick={handleBackToProjects}
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar para Projetos
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8">
              <Badge className="mb-4 font-mono" data-testid="badge-category">
                {project.category.toUpperCase()}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" data-testid="text-project-title">
                {project.title}
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mb-6 leading-relaxed" data-testid="text-project-description">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {project.demoUrl && (
                  <Button asChild data-testid="button-demo">
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Ver Demo
                    </a>
                  </Button>
                )}
                {project.githubUrl && (
                  <Button variant="outline" asChild data-testid="button-github">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Ver Código
                    </a>
                  </Button>
                )}
              </div>
            </div>

            <div
              className={`relative aspect-video mb-12 rounded-2xl overflow-hidden border border-border/50 bg-muted shadow-lg shadow-primary/5 ${project.gif ? "cursor-pointer group" : ""}`}
              onMouseEnter={() => project.gif && setShowGif(true)}
              onMouseLeave={() => project.gif && setShowGif(false)}
              onClick={() => project.gif && setShowGif((prev) => !prev)}
            >
              <img
                src={showGif && project.gif ? project.gif : project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-opacity duration-300"
                data-testid="img-project-hero"
              />
              {project.gif && (
                <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-md border border-border/60 text-xs font-medium text-foreground flex items-center gap-1.5 shadow-sm transition-opacity duration-300">
                  <Play className="w-3 h-3 text-primary fill-primary" />
                  <span>{showGif ? "Preview animado ativo" : "Passe o mouse ou toque para preview"}</span>
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="md:col-span-2 space-y-8">
                <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-border/50">
                  <h2 className="text-2xl font-semibold mb-4">Sobre este Projeto</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.longDescription}
                  </p>
                </Card>

                {project.howToRun.length > 0 && (
                  <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-border/50">
                    <h2 className="text-2xl font-semibold mb-4">Como Rodar Localmente</h2>
                    <ol className="space-y-3">
                      {project.howToRun.map((step, index) => (
                        <li key={index} className="flex gap-3">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-mono font-semibold">
                            {index + 1}
                          </span>
                          <span className="text-muted-foreground font-mono text-sm pt-0.5 break-words">
                            {step}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </Card>
                )}

                {project.screenshots.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-semibold mb-4">Capturas de Tela</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {project.screenshots.map((screenshot, index) => (
                        <div
                          key={index}
                          className="aspect-video rounded-xl overflow-hidden bg-muted border border-border/50"
                        >
                          <img
                            src={screenshot}
                            alt={`Captura de tela ${index + 1} de ${project.title}`}
                            loading="lazy"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            data-testid={`img-screenshot-${index}`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
                  <h3 className="text-lg font-semibold mb-4">Tecnologias</h3>
                  <div className="flex flex-col gap-2.5">
                    {project.techStack.map((tech) => (
                      <div
                        key={tech}
                        className="flex items-center gap-2.5 text-sm"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                        <span className="font-mono text-muted-foreground">{tech}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
                  <h3 className="text-lg font-semibold mb-4">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="font-mono text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
