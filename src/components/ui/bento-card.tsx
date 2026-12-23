import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  spotlight?: boolean;
}

export function BentoCard({ children, className, spotlight = true }: BentoCardProps) {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 });
  const spotlightBackground = useMotionTemplate`radial-gradient(400px circle at ${springX}px ${springY}px, hsl(var(--primary) / 0.12), transparent 45%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!spotlight) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      className={cn(
        "group relative overflow-hidden rounded-2xl",
        "bg-card/40 backdrop-blur-xl",
        "border border-border/50",
        "shadow-lg shadow-primary/5",
        "hover:border-primary/30 hover:shadow-primary/10",
        "transition-[color,background-color,border-color,box-shadow] duration-500",
        className
      )}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
    >
      {/* Spotlight interno */}
      {spotlight && (
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: spotlightBackground }}
        />
      )}

      {/* Gradiente sutil de fundo */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />

      {/* Conteúdo */}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
