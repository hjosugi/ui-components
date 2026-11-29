import { Fragment } from "react";
import type { ReactNode } from "react";

export interface DescriptionItem {
  term: ReactNode;
  description: ReactNode;
}

export function DescriptionList({ items }: { items: DescriptionItem[] }) {
  return (
    <dl className="uc-desc">
      {items.map((item, index) => (
        <Fragment key={index}>
          <dt>{item.term}</dt>
          <dd>{item.description}</dd>
        </Fragment>
      ))}
    </dl>
  );
}
