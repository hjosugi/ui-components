import type { ReactNode } from "react";

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  defaultOpen?: string[];
}

export function Accordion({ items, defaultOpen = [] }: AccordionProps) {
  return (
    <div className="uc-accordion">
      {items.map((item) => (
        <details key={item.id} className="uc-accordion__item" open={defaultOpen.includes(item.id)}>
          <summary>{item.title}</summary>
          <div className="uc-accordion__content">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
