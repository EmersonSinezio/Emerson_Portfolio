import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { projects } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import { Link } from "wouter";
import type { Project } from "@shared/schema";

type FilterTab = "all" | "frontend" | "backend";

const tabs: { id: FilterTab; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "frontend", label: "Front-end" },
  { id: "backend", label: "Back-end" },
];

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const filteredProjects = projects.filter((project) => {
    if (activeTab === "all") return true;
    if (activeTab === "frontend") return project.category === "Front-end";
    if (activeTab === "backend") return project.category === "Back-end";
    return false;
  });

  return (
    <section id="projects" className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Projetos em Destaque
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Esta seção reúne trabalhos desenvolvidos ao longo de dois anos,
              incluindo projetos pessoais, estudos técnicos e recriações de
              sistemas com as versões atualizadas de minhas habilidades. O
              objetivo é apresentar não apenas códigos, mas a trajetória de
              aprendizado e aprimoramento constante.
            </p>
          </motion.div>
        </div>

        <div
          className="flex justify-center mb-12"
          role="tablist"
          aria-label="Filtrar projetos por categoria"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full bg-background/70 border border-border/60 backdrop-blur-sm">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-5 py-2 text-sm font-medium rounded-full transition-colors min-w-[104px] ${
                    isActive
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectsActiveTab"
                      className="absolute inset-0 rounded-full bg-primary shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-5, 5]);

  const springRotateX = useSpring(rotateX, { stiffness: 150, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 150, damping: 20 });

  const spotXPct = useTransform(x, [-0.5, 0.5], [0, 100]);
  const spotYPct = useTransform(y, [-0.5, 0.5], [0, 100]);
  const spotXSpring = useSpring(spotXPct, { stiffness: 150, damping: 20 });
  const spotYSpring = useSpring(spotYPct, { stiffness: 150, damping: 20 });
  const spotlightBackground = useMotionTemplate`radial-gradient(320px circle at ${spotXSpring}% ${spotYSpring}%, hsl(var(--primary) / 0.14), transparent 60%)`;

  function handleMouse(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const mouseX = (event.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (event.clientY - rect.top) / rect.height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const visibleTech = project.techStack.slice(0, 4);
  const extraCount = project.techStack.length - visibleTech.length;
  const externalUrl = project.demoUrl || project.githubUrl;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className="h-full"
    >
      <div className="relative bg-background rounded-2xl overflow-hidden border border-border/60 shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300 h-full flex flex-col group">
        {/* Spotlight overlay */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20"
          style={{ background: spotlightBackground }}
        />

        <div className="relative overflow-hidden aspect-video bg-muted">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <Badge
            variant="secondary"
            className="absolute top-3 left-3 z-10 bg-background/85 backdrop-blur-md border border-border/50 font-mono text-[11px]"
          >
            {project.category}
          </Badge>
          {externalUrl && (
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
              <Button
                asChild
                variant="secondary"
                size="sm"
                className="shadow-md translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
              >
                <a href={externalUrl} target="_blank" rel="noopener noreferrer">
                  {project.demoUrl ? "Ver Demo" : "Ver Código"}
                  <ExternalLink className="ml-2 w-3.5 h-3.5" />
                </a>
              </Button>
            </div>
          )}
        </div>

        <div className="p-6 flex flex-col flex-1 relative z-30">
          <div className="flex flex-wrap items-center gap-1.5 mb-3">
            {visibleTech.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded-md"
              >
                {tech}
              </span>
            ))}
            {extraCount > 0 && (
              <span className="text-[11px] font-mono text-muted-foreground px-1">
                +{extraCount}
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
            {project.description}
          </p>

          <Button
            asChild
            variant="outline"
            className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors"
          >
            <Link href={`/project/${project.id}`}>Ver Detalhes</Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
