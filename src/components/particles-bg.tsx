import { useEffect, useMemo, useState } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";
import { useTheme } from "@/components/theme-provider";

export function ParticlesBg() {
  const [init, setInit] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    let active = true;
    import("@tsparticles/engine").then(({ tsParticles }) => {
      loadSlim(tsParticles).then(() => {
        if (active) setInit(true);
      });
    });
    return () => {
      active = false;
    };
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      particles: {
        color: {
          value:
            theme === "dark"
              ? ["#ffffff", "#c91d2b"]
              : ["#737373", "#bb1b28"],
        },
        move: {
          direction: "none",
          enable: true,
          outModes: {
            default: "bounce",
          },
          random: true,
          speed: 0.45,
          straight: false,
        },
        number: {
          density: {
            enable: true,
          },
          value: 40,
        },
        opacity: {
          value: theme === "dark" ? { min: 0.12, max: 0.35 } : { min: 0.15, max: 0.32 },
        },
        size: {
          value: { min: 1, max: 2 },
        },
      },
      detectRetina: true,
    }),
    [theme]
  );

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      options={options}
      className="absolute inset-0 pointer-events-none"
    />
  );
}
