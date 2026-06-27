import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";
import type { TimelineEntry } from "@shared/schema";
import { timeline } from "@/lib/data";

function TimelineItem({ entry, index }: { entry: TimelineEntry; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });

  const isLeft = index % 2 === 0;
  const Icon = entry.type === "experience" ? Briefcase : GraduationCap;

  const formatDate = (date: string) => {
    const d = new Date(date);
    return d.toLocaleDateString("pt-BR", { year: "numeric", month: "short" });
  };
  
  const dateString = `${formatDate(entry.startDate)} — ${entry.endDate ? formatDate(entry.endDate) : "O Presente"}`;

  return (
    <div ref={ref} className="relative mb-12 lg:mb-24 w-full">
      <div className="flex flex-col lg:flex-row items-center justify-center w-full">
        
        {/* Lado Esquerdo (Cartão ou Data) */}
        <div className={`w-full lg:w-[45%] flex ${isLeft ? 'justify-end lg:pr-12' : 'justify-end lg:justify-start lg:pl-12'} mb-4 lg:mb-0 relative z-10 order-2 lg:order-1`}>
          {isLeft ? (
            <TimelineCard entry={entry} Icon={Icon} isInView={isInView} />
          ) : (
            <TimelineDate date={dateString} isInView={isInView} align="right" />
          )}
        </div>

        {/* Ponto Central Animado */}
        <div className="absolute left-6 lg:left-1/2 flex items-center justify-center w-12 h-12 -translate-x-1/2 z-20 order-1 lg:order-2">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
            className="w-4 h-4 rounded-full bg-primary ring-[6px] ring-background border-2 border-primary/20 shadow-[0_0_15px_rgba(var(--primary),0.3)]"
          />
        </div>

        {/* Lado Direito (Cartão ou Data) */}
        <div className={`w-full lg:w-[45%] flex ${!isLeft ? 'justify-start lg:pl-12' : 'justify-start lg:justify-end lg:pr-12'} relative z-10 order-3`}>
          {!isLeft ? (
            <TimelineCard entry={entry} Icon={Icon} isInView={isInView} />
          ) : (
            <TimelineDate date={dateString} isInView={isInView} align="left" />
          )}
        </div>

      </div>
    </div>
  );
}

// Subcomponente para o Cartão
function TimelineCard({ entry, Icon, isInView }: { entry: any, Icon: any, isInView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
      animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 30, filter: "blur(10px)" }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.2 }}
      className="w-full ml-12 lg:ml-0"
    >
      <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-border/40 hover:border-primary/30 transition-all duration-500 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:hover:shadow-[0_8px_30px_rgba(255,255,255,0.02)] group">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight text-foreground/90 group-hover:text-primary transition-colors">
                {entry.title}
              </h3>
              <p className="text-sm font-medium text-muted-foreground mt-1">
                {entry.organization} {entry.location && <span className="opacity-50 mx-1">•</span>} {entry.location}
              </p>
            </div>
          </div>

          <p className="text-muted-foreground/80 text-sm leading-relaxed mt-2">
            {entry.description}
          </p>

          <div className="flex flex-wrap gap-2 mt-2">
            {entry.technologies.map((tech: string) => (
              <Badge key={tech} variant="secondary" className="bg-secondary/50 hover:bg-secondary text-xs rounded-full px-3 py-1 font-medium transition-colors">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

// Subcomponente para a Data flutuante (Desktop)
function TimelineDate({ date, isInView, align }: { date: string, isInView: boolean, align: 'left' | 'right' }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: align === 'left' ? -20 : 20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: align === 'left' ? -20 : 20 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className={`hidden lg:flex items-center gap-2 text-muted-foreground/60 font-mono text-sm uppercase tracking-wider w-full ${align === 'right' ? 'justify-start' : 'justify-end'}`}
    >
      {align === 'left' && <span className="mt-0.5">{date}</span>}
      <Calendar className="w-4 h-4 opacity-70" />
      {align === 'right' && <span className="mt-0.5">{date}</span>}
    </motion.div>
  );
}

export function TimelineSection() {
  const containerRef = useRef(null);
  
  // Hook do framer-motion para pegar a rolagem da página na seção
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  return (
    <section id="timeline" ref={containerRef} className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 relative">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 md:mb-32"
        >
          <Badge variant="outline" className="mb-4 rounded-full px-4 py-1.5 border-primary/20 bg-primary/5 text-primary">
            Trajetória
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Experiência & Educação
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Um resumo da minha jornada profissional e formação acadêmica até o momento.
          </p>
        </motion.div>

        <div className="relative">
          {/* Linha de fundo (fina e cinza/translúcida) */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-[2px] bg-border/40 -translate-x-1/2" />
          
          {/* Linha de progresso animada (cor primária) que cresce com o scroll */}
          <motion.div 
            className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-[2px] bg-primary -translate-x-1/2 origin-top"
            style={{ scaleY: scrollYProgress }}
          />

          <div className="relative z-10 flex flex-col pt-8">
            {timeline.map((entry, index) => (
              <TimelineItem key={entry.id} entry={entry} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}