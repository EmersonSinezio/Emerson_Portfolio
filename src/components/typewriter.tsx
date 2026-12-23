import { useState, useEffect } from "react";

const texts = [
  "Desenvolvedor Full Stack",
  "Java | Spring Boot",
  "React | TypeScript",
];

export function Typewriter() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    const fullText = texts[loopNum % texts.length];

    let delay = isDeleting ? 45 : 110;
    if (!isDeleting && text === fullText) {
      delay = 1600;
    } else if (isDeleting && text === "") {
      delay = 400;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && text === fullText) {
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
      } else {
        setText(
          isDeleting
            ? fullText.substring(0, text.length - 1)
            : fullText.substring(0, text.length + 1)
        );
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, isDeleting, loopNum]);

  return (
    <div className="text-xl sm:text-2xl md:text-3xl font-bold font-mono mb-8 text-foreground min-h-[2.25rem] md:min-h-[2.75rem] flex items-center justify-center">
      <span className="text-primary">&lt;</span>
      <span>{text}</span>
      <span
        aria-hidden="true"
        className="inline-block w-[3px] h-[1.1em] bg-primary ml-1 animate-[blink_1s_step-end_infinite]"
      />
      <span className="text-primary">/&gt;</span>
    </div>
  );
}
