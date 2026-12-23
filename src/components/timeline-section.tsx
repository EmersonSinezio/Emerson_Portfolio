import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, GraduationCap, Calendar, type LucideIcon } from "lucide-react";
import type { TimelineEntry } from "@shared/schema";
import { timeline } from "@/lib/data";

function formatTimelineDate(date: string) {
  const d = new Date(date);
  return d.toLocaleDateString("pt-BR", { year: "numeric", month: "short", timeZone: "UTC" });
}

function TimelineItem({ entry, index }: { entry: TimelineEntry; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });

  const isLeft = index % 2 === 0;
  const Icon = entry.type === "experience" ? Briefcase : GraduationCap;
  const dateString = `${formatTimelineDate(entry.startDate)} — ${entry.endDate ? formatTimelineDate(entry.endDate) : "Atual"}`;

  return (
    <div ref={ref} className="relative mb-10 lg:mb-20 w-full">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-center w-full">
        {/* Lado Esquerdo (Cartão ou Data no Desktop) */}
        <div
          className={`w-full lg:w-[45%] flex ${
            isLeft
              ? "justify-end lg:pr-12"
              : "justify-end lg:justify-start lg:pl-12"
          } relative z-10 order-2 lg:order-1`}
        >
          {isLeft ? (
            <TimelineCard entry={entry} Icon={Icon} isInView={isInView} date={dateString} />
          ) : (
            <TimelineDate date={dateString} isInView={isInView} align="right" />
          )}
        </div>

        {/* Ponto Central Animado */}
        <div className="absolute left-6 lg:left-1/2 top-6 lg:top-auto flex items-center justify-center w-12 h-12 -translate-x-1/2 z-20 order-1 lg:order-2">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
            className="w-4 h-4 rounded-full bg-primary ring-[6px] ring-background border-2 border-primary/20 animate-pulse-glow"
          />
        </div>

        {/* Lado Direito (Cartão ou Data no Desktop) */}
        <div
          className={`w-full lg:w-[45%] flex ${
            !isLeft
              ? "justify-start lg:pl-12"
              : "justify-start lg:justify-end lg:pr-12"
          } relative z-10 order-3`}
        >
          {!isLeft ? (
            <TimelineCard entry={entry} Icon={Icon} isInView={isInView} date={dateString} />
          ) : (
            <TimelineDate date={dateString} isInView={isInView} align="left" />
          )}
        </div>
      </div>
    </div>
  );
}

interface TimelineCardProps {
  entry: TimelineEntry;
  Icon: LucideIcon;
  isInView: boolean;
  date: string;
}

function TimelineCard({ entry, Icon, isInView, date }: TimelineCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      animate={
        isInView
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 24, filter: "blur(8px)" }
      }
      transition={{ duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.12 }}
      className="w-full pl-14 lg:pl-0"
    >
      <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:hover:shadow-[0_8px_30px_rgba(255,255,255,0.03)] group">
        <div className="flex flex-col gap-4">
          {/* Data visível apenas no mobile/tablet */}
          <div className="flex lg:hidden items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-primary">
            <Calendar className="w-3.5 h-3.5" />
            <span>{date}</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold tracking-tight text-foreground/95 group-hover:text-primary transition-colors">
                {entry.title}
              </h3>
              <p className="text-sm font-medium text-muted-foreground mt-1">
                {entry.organization}
                {entry.location && (
                  <>
                    <span className="opacity-50 mx-1.5">•</span>
                    {entry.location}
                  </>
                )}
              </p>
            </div>
          </div>

          <p className="text-muted-foreground/90 text-sm leading-relaxed">
            {entry.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {entry.technologies.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="bg-secondary/60 hover:bg-secondary text-xs rounded-full px-3 py-1 font-medium transition-colors"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function TimelineDate({
  date,
  isInView,
  align,
}: {
  date: string;
  isInView: boolean;
  align: "left" | "right";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: align === "left" ? -20 : 20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: align === "left" ? -20 : 20 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className={`hidden lg:flex items-center gap-2 text-muted-foreground/70 font-mono text-sm uppercase tracking-wider w-full ${
        align === "right" ? "justify-start" : "justify-end"
      }`}
    >
      {align === "left" && <span className="mt-0.5">{date}</span>}
      <Calendar className="w-4 h-4 opacity-70" />
      {align === "right" && <span className="mt-0.5">{date}</span>}
    </motion.div>
  );
}

export function TimelineSection() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  return (
    <section id="timeline" ref={containerRef} className="py-20 md:py-28 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-24"
        >
          <Badge variant="outline" className="mb-4 rounded-full px-4 py-1.5 border-primary/20 bg-primary/5 text-primary">
            Trajetória
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Experiência & Educação
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Um resumo da minha jornada profissional e formação acadêmica até o momento.
          </p>
        </motion.div>

        <div className="relative">
          {/* Linha de fundo */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-[2px] bg-border/50 -translate-x-1/2" />

          {/* Linha de progresso animada */}
          <motion.div
            className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-[2px] bg-primary -translate-x-1/2 origin-top"
            style={{ scaleY: smoothProgress }}
          />

          <div className="relative z-10 flex flex-col pt-4">
            {timeline.map((entry, index) => (
              <TimelineItem key={entry.id} entry={entry} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}