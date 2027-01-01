import type { ReactNode } from 'react';

function linkedText(value: string): ReactNode[] {
  return value.split(/(https:\/\/[^\s<>]+)/g).map((part, index) =>
    part.startsWith('https://')
      ? <a href={part} key={index} rel="noreferrer" target="_blank">{part}</a>
      : part);
}

/** The reviewed bulletin uses headings, paragraphs and numbered steps; render text safely. */
export function ReviewedUpdate({ content }: { content: string }) {
  return <div data-reviewed-update>{content.split(/\n\n+/).map((block, index) => {
    if (block.startsWith('### ')) return <h3 key={index}>{block.slice(4)}</h3>;
    if (block.startsWith('## ')) return <h2 key={index}>{block.slice(3)}</h2>;
    return <p key={index} style={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{linkedText(block)}</p>;
  })}</div>;
}
