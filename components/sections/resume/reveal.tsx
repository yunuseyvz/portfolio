import type { ReactNode } from "react";

interface RevealProps {
  id: string;
  open: boolean;
  children: ReactNode;
}

/** Opens and closes its content by height. Closed content can't be focused. */
export function Reveal({ id, open, children }: RevealProps) {
  return (
    <div
      id={id}
      inert={!open}
      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}
