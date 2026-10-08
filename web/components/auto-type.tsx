import { Fragment, type ReactNode } from "react";

/**
 * Overview text block for the Facilities pages. Paragraphs fade and rise one
 * after another once the block scrolls into view (the shared data-sc-in /
 * data-sc-stagger reveal from the scroll engine that ScrollLayer starts).
 * `insertBefore` drops an element (e.g. a floated photo) before paragraph
 * `index`.
 */
export function AutoTypeSplit({
  title,
  paragraphs,
  headingId,
  insertBefore,
}: {
  title?: string;
  paragraphs: string[];
  headingId?: string;
  insertBefore?: { index: number; node: ReactNode };
}) {
  return (
    <div className={`an-wrap${title ? " an-split" : ""}`}>
      {title ? (
        <h2 className="an-h2" id={headingId}>
          {title}
        </h2>
      ) : null}
      <div className="an-col" data-sc-in data-sc-stagger="110">
        {paragraphs.map((t, i) => (
          <Fragment key={i}>
            {insertBefore && insertBefore.index === i ? insertBefore.node : null}
            <p className="an-p">{t}</p>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
