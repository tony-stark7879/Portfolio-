import { useEffect, useState } from 'react';

interface TypewriterOptions {
  typeSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
  /** When true, whole phrases swap without the typing effect. */
  reduced?: boolean;
}

/** Types and deletes each phrase in turn, looping forever. */
export function useTypewriter(
  phrases: readonly string[],
  { typeSpeed = 65, deleteSpeed = 35, pause = 1800, reduced = false }: TypewriterOptions = {},
) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index % phrases.length];

  useEffect(() => {
    if (reduced) {
      const timer = window.setTimeout(() => setIndex((i) => i + 1), 3000);
      return () => window.clearTimeout(timer);
    }

    const finishedTyping = !deleting && text === phrase;
    const finishedDeleting = deleting && text === '';
    const delay = finishedTyping ? pause : deleting ? deleteSpeed : typeSpeed;

    const timer = window.setTimeout(() => {
      if (finishedTyping) {
        setDeleting(true);
      } else if (finishedDeleting) {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(deleting ? phrase.slice(0, text.length - 1) : phrase.slice(0, text.length + 1));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [text, deleting, phrase, reduced, typeSpeed, deleteSpeed, pause]);

  return reduced ? phrase : text;
}
