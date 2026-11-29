import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import portrait from '../../assets/ascii-portrait.webp';
import { SectionHeading } from '../PortfolioDetails';
import { trinketShelf } from '../../data/trinketShelf';

const { profile } = portfolioData;

const experience = [
  'AI Engineer at NectarSearch.ae',
  'Co-lead at UoBD Computing Club (Present)',
  'Outreach Officer at ACM UoBD (Present)',
  'Founding Engineer at Murtabit'
];

export default function AboutSection() {
  return (
    <section className="site-shell page-section about-section" id="disk-about" tabIndex={-1} aria-labelledby="about-heading">
      <div className="about-grid">
        <div className="about-copy">
          <SectionHeading id="about-heading" label="About & experience">A bit <em>about me.</em></SectionHeading>
          <p className="about-bio">{profile.bio[0]}</p>
          <dl className="about-facts">
            {profile.stats.filter(({ label }) => label !== 'Status').map(({ label, value }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>

        <div className="about-aside">
          <figure className="portrait-print">
            <a href={import.meta.env.BASE_URL + 'figma_node_4_75.png'} target="_blank" rel="noreferrer" aria-label="View full-size ASCII portrait">
              <img src={portrait} width="1040" height="518" loading="lazy" decoding="async" alt="Fatima Saadat Ali’s portrait rendered in ASCII characters" />
            </a>
          </figure>
          <div className="interests-note">
            <h3>Hyperfixations</h3>
            <p>3D Printing, Journaling with Hobonichis and Buying useless trinkets I'll definetly never end up using ;0</p>
          </div>
        </div>
      </div>

      <div className="experience">
        <h3>Work experience</h3>
        <ul>
          {experience.map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>

      {trinketShelf.length > 0 && (
        <div className="trinket-shelf">
          <h3>Things on my shelf</h3>
          <div className="trinket-items">
            {trinketShelf.map(({ src, alt, caption, width, height }) => (
              <figure key={src}>
                <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
                {caption && <figcaption>{caption}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
