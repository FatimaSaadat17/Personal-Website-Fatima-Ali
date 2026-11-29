import React from 'react';

export function SectionHeading({ id, label, children, description }) {
  return (
    <div className="section-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h2 id={id}>{children}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export function TeaDrawing({ className }) {
  return (
    <svg className={className} viewBox="0 0 74 60" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 30c1 15 10 23 23 23 14 0 24-8 25-23M58 34c16-9 18 9-4 10M15 53c10 5 31 5 42 0" />
      <path d="M12 30c0-4 10-7 24-7 13 0 24 3 24 7s-11 7-24 7c-14 0-24-3-24-7Z" />
      <path d="M26 30c4-2 16-3 21 0M28 19c-5-4 8-7 4-13M41 18c-3-3 6-7 4-11" />
    </svg>
  );
}
