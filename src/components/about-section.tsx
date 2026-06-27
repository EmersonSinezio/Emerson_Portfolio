import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BentoCard } from "@/components/ui/bento-card";
import {
  FaJava, FaReact, FaDocker, FaGitAlt, FaNodeJs,
  FaDatabase, FaServer, FaCode, FaTools
} from "react-icons/fa";
import {
  SiSpringboot, SiSpring, SiTypescript, SiTailwindcss,
  SiPostgresql, SiExpress, SiPostman
} from "react-icons/si";


const skillCategories = [
  {
    title: "Backend Core",
    icon: FaServer,
    skills: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "Node.js"]
  },
  {
    title: "Frontend & UI",
    icon: FaCode,
    skills: ["React", "TypeScript", "Tailwind CSS", "HTML5/CSS3"]
  },
  {
    title: "Database",
    icon: FaDatabase,
    skills: ["PostgreSQL", "MongoDB", "JDBC"]
  },
  {
    title: "DevOps & Tools",
    icon: FaTools,
    skills: ["Docker", "Git", "Postman", "Vercel"]
  }
];

const techIcons = [
  { name: "Java", icon: FaJava },
  { name: "Spring Boot", icon: SiSpringboot },
  { name: "Spring Data JPA", icon: SiSpring },
  { name: "React", icon: FaReact },
  { name: "Node.js", icon: FaNodeJs },
  { name: "Express.js", icon: SiExpress },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Docker", icon: FaDocker },
  { name: "Git", icon: FaGitAlt },
  { name: "Postman", icon: SiPostman },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Sobre Mim
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Transformando requisitos complexos em software funcional e elegante.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Avatar Card - Ocupa 1 coluna e 2 linhas em desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="md:col-span-1 md:row-span-2"
          >
            <BentoCard className="p-8 h-full flex flex-col items-center justify-center">
              <Avatar className="w-48 h-48 md:w-56 md:h-56 border-4 border-primary/20 shadow-xl mb-6" data-testid="img-avatar">
                <AvatarImage src="/assets/me.png" alt="Emerson Mesquita" />
                <AvatarFallback className="text-4xl font-bold">EM</AvatarFallback>
              </Avatar>
              <h3 className="text-2xl font-bold text-center mb-2">Emerson Mesquita</h3>
              <p className="text-sm text-muted-foreground text-center">
                Desenvolvedor Full Stack
              </p>
            </BentoCard>
          </motion.div>

          {/* Bio Card - Ocupa 2 colunas em desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2"
          >
            <BentoCard className="p-8 h-full">
              <h3 className="text-xl font-semibold mb-4 text-primary">Bio Profissional</h3>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Desenvolvedor Full Stack com foco central em <strong className="text-foreground">Java e Spring Boot</strong>.
                  Combino sólida compreensão de arquitetura backend e APIs REST com a capacidade de criar interfaces modernas.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Minha experiência inclui o desenvolvimento de aplicações Desktop com integração via <strong className="text-foreground">JDBC e PostgreSQL</strong>,
                  além de vivência no ecossistema <strong className="text-foreground">React e Node.js</strong>. Minha atuação prévia em infraestrutura
                  me garante uma visão sistêmica privilegiada para resolução de problemas.
                </p>
              </div>
            </BentoCard>
          </motion.div>

          {/* Skill Cards - 3 cards pequenos */}
          {skillCategories.slice(0, 3).map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
            >
              <BentoCard className="p-6 h-full" spotlight={false}>
                <div className="flex items-center gap-2 mb-3">
                  <category.icon className="w-5 h-5 text-primary" />
                  <h4 className="text-sm font-semibold">{category.title}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="px-3 py-1 bg-secondary/50 text-secondary-foreground rounded-md text-xs font-medium border border-border/50 hover:bg-secondary transition-colors cursor-default"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </BentoCard>
            </motion.div>
          ))}
        </div>

        {/* Tech Icons Scroll */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <BentoCard className="p-6 overflow-hidden" spotlight={false}>
            <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
              <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll">
                {techIcons.map((tech) => (
                  <li key={tech.name}>
                    <div className="flex flex-col items-center gap-2 group">
                      <tech.icon className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                    </div>
                  </li>
                ))}
              </ul>
              <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll" aria-hidden="true">
                {techIcons.map((tech) => (
                  <li key={`${tech.name}-duplicate`}>
                    <div className="flex flex-col items-center gap-2 group">
                      <tech.icon className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </BentoCard>
        </motion.div>
      </div>
    </section>
  );
}