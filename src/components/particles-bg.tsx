import { useEffect, useState } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

export function ParticlesBg() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    import("@tsparticles/engine").then(({ tsParticles }) => {
      loadSlim(tsParticles).then(() => {
        setInit(true);
      });
    });
  }, []);

  const options: ISourceOptions = {
    fullScreen: { enable: false },
    fpsLimit: 60,
    particles: {
      color: {
        value: ["#ffffff", "hsl(355, 75%, 45%)"],
      },
      move: {
        direction: "none",
        enable: true,
        outModes: {
          default: "bounce",
        },
        random: true,
        speed: 0.5,
        straight: false,
      },
      number: {
        density: {
          enable: true,
        },
        value: 40,
      },
      opacity: {
        value: { min: 0.1, max: 0.3 },
      },
      size: {
        value: { min: 1, max: 2 },
      },
    },
    detectRetina: true,
  };

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      options={options}
      className="absolute inset-0 pointer-events-none"
    />
  );
}
