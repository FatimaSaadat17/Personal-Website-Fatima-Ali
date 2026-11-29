import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { SectionHeading } from '../PortfolioDetails';

export default function SkillsSection() {
  return (
    <section className="site-shell page-section skills-section" id="disk-skills" tabIndex={-1} aria-labelledby="skills-heading">
      <SectionHeading id="skills-heading" label="Technical skills" description="Tools, machine learning architectures, frameworks, and core foundations.">
        My <em>toolkit.</em>
      </SectionHeading>

      <div className="skills-grid">
        {portfolioData.skills.categories.map(category => (
          <div key={category.name} className="skill-category">
            <h3>{category.name}</h3>
            <dl>
              {category.skills.map(({ name, level }) => (
                <div key={name}><dt>{name}</dt><dd>{level}</dd></div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
