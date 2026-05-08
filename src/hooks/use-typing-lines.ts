import { useEffect, useMemo, useState } from "react";

export function useTypingLines(lines: string[], typingSpeed = 28, pause = 900) {
  const [content, setContent] = useState<string[]>([]);
  const joined = useMemo(() => lines.join("\n"), [lines]);

  useEffect(() => {
    let index = 0;
    let active = true;
    let timeoutId = 0;

    const characters = joined.split("");
    const next = () => {
      if (!active) {
        return;
      }

      if (index <= characters.length) {
        const chunk = joined.slice(0, index);
        setContent(chunk.split("\n"));
        index += 1;
        timeoutId = window.setTimeout(next, typingSpeed);
        return;
      }

      timeoutId = window.setTimeout(() => {
        index = 0;
        setContent([]);
        next();
      }, pause);
    };

    next();

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
    };
  }, [joined, pause, typingSpeed]);

  return content;
}
