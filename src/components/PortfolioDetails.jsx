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

export function BotanicalDrawing({ className }) {
  return (
    <svg className={className} viewBox="0 0 118 126" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 114C43 100 69 70 86 31M39 98c5-22-4-31-18-38-2 19 2 32 18 38ZM57 82c14-17 29-19 46-16-7 16-24 23-46 16ZM65 68c5-24-6-37-20-44-2 18 3 34 20 44ZM77 56c5-13 20-21 35-19-5 14-18 22-35 19ZM86 31C83 15 90 8 105 4c0 12-7 23-19 27Z" />
      <path d="m39 98-10-26m28 10 30-11M65 68 51 39m26 17 23-13M85 34l14-22" />
      <path d="M16 33v14m-7-7h14m73 60v12m-6-6h12" />
    </svg>
  );
}
