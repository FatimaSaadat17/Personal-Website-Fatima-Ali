import React, { useState } from 'react';
import { Activity, AppWindow, Atom, ChartNoAxesCombined, Focus, Gamepad2, Route, ScanLine } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { SectionHeading } from '../PortfolioDetails';

const { projects } = portfolioData;
const categories = ['All', 'Cheminformatics & AI', 'Quantitative Finance', 'Full Stack App', 'Game Dev'];

const projectIllustrations = {
  'bindingdb-dta': [Atom, 'garden'],
  'bbbp-predict': [ScanLine, 'linen'],
  'masar-app': [Route, 'rose'],
  'yolo-detection': [Focus, 'garden'],
  'time-series-forecasting': [ChartNoAxesCombined, 'linen'],
  'classification-nn': [Activity, 'rose'],
  'full stack-ml-app': [Gamepad2, 'garden']
};

const referenceLinks = {
  'bindingdb-dta': 'Paper reference',
  'bbbp-predict': 'Paper reference',
  'classification-nn': 'Dataset'
};

function ProjectDescription({ text }) {
  return text.split(/(https?:\/\/[^\s]+)/).map((part, index) =>
    index % 2 === 0 ? part : <a key={part} href={part} target="_blank" rel="noreferrer">{part}</a>
  );
}

function ProjectLinks({ project }) {
  const { code, demo, paper } = project.links;

  return (
    <div className="project-links">
      {code === '#' && <span className="project-link-unavailable">Source code unavailable</span>}
      {code && code !== '#' && <a href={code} target="_blank" rel="noreferrer">Source code</a>}
      {demo && <a href={demo} target="_blank" rel="noreferrer">Live preview</a>}
      {paper && <a href={paper} target="_blank" rel="noreferrer">{referenceLinks[project.id] || 'Read notes'}</a>}
    </div>
  );
}

function ProjectEntry({ project }) {
  const [Illustration, background] = projectIllustrations[project.id] || [AppWindow, 'linen'];

  return (
    <li className="project-entry" value={projects.indexOf(project) + 1}>
      <article className="project-row">
        <div className={'project-thumbnail ' + background} aria-hidden="true">
          <Illustration strokeWidth={1.15} size={42} />
          <span className="thumbnail-star">✦</span>
        </div>
        <div className="project-heading">
          <p className="project-category eyebrow">{project.category}{project.badge && <span>{project.badge}</span>}</p>
          <h3>{project.title}</h3>
        </div>
        <div className="project-details">
          <p className="project-description"><ProjectDescription text={project.description} /></p>
          <p className="project-tags">{project.tags.join(' · ')}</p>
        </div>
        <ProjectLinks project={project} />
      </article>
    </li>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filtered = activeFilter === 'All' ? projects : projects.filter(project => project.category === activeFilter);
  const resultLabel = filtered.length + (filtered.length === 1 ? ' project' : ' projects');

  return (
    <section className="site-shell page-section work-section" id="disk-projects" tabIndex={-1} aria-labelledby="work-heading">
      <div className="work-header">
        <SectionHeading id="work-heading" label="Portfolio">Selected <em>work.</em></SectionHeading>
        <p className="work-description">Interactive research codebases, deep learning models, and software creations.</p>
      </div>

      <div className="work-toolbar">
        <div className="project-filters" aria-label="Filter projects" role="group">
          {categories.map(category => (
            <button
              key={category}
              type="button"
              aria-pressed={activeFilter === category}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="project-count eyebrow" role="status">{resultLabel}</p>
      </div>

      {filtered.length ? (
        <ol className="project-list">
          {filtered.map(project => <ProjectEntry key={project.id} project={project} />)}
        </ol>
      ) : (
        <p className="empty-projects">There are no projects in this category yet.</p>
      )}
    </section>
  );
}
