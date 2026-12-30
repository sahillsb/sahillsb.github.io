import { useEffect, useRef } from 'react';

// Open dialogs, oldest first. A project pop-up can sit on top of the "All projects" one.
const stack: symbol[] = [];

const lockScroll = (locked: boolean) => {
  document.body.style.overflow = locked ? 'hidden' : '';
  document.documentElement.style.overflow = locked ? 'hidden' : '';
};

/** Escape closes only the top dialog; page scroll stays locked while any dialog is open. */
export function useDialog(onEscape: () => void) {
  const handler = useRef(onEscape);
  handler.current = onEscape;

  useEffect(() => {
    const id = Symbol();
    stack.push(id);
    lockScroll(true);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && stack[stack.length - 1] === id) handler.current();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      stack.splice(stack.indexOf(id), 1);
      if (stack.length === 0) lockScroll(false);
    };
  }, []);
}
