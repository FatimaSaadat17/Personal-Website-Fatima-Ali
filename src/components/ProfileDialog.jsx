import React from 'react';
import { X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { trinketShelf } from '../data/trinketShelf';
import portrait from '../assets/fatima-portrait.webp';
import asciiPortrait from '../assets/ascii-portrait.webp';

const { profile } = portfolioData;
const emailAddresses = profile.socialLinks.email.split('|').map(email => email.trim());

const experience = [
  'AI Engineer at NectarSearch.ae',
  'AI & Automation Team member at UBFalcons',
  'Co-lead at UoBD Computing Club (Present)',
  'Outreach Officer at ACM UoBD (Present)',
  'Founding Engineer at Murtabit'
];

export default function ProfileDialog({ dialogRef, onClose }) {
  function dismissFromBackdrop(event) {
    if (event.target === event.currentTarget) event.currentTarget.close();
  }

  return (
    <dialog className="profile-dialog" id="profile-file" aria-labelledby="profile-file-title" ref={dialogRef} onClose={onClose} onClick={dismissFromBackdrop}>
      <header className="profile-file-header">
        <p className="eyebrow profile-file-tab">About &amp; contact</p>
        <button type="button" className="profile-close" aria-label="Close profile" onClick={() => dialogRef.current.close()}>
          <X aria-hidden="true" size={20} />
        </button>
      </header>

      <div className="profile-file-content">
        <section className="profile-summary" id="disk-about" aria-labelledby="profile-file-title">
          <figure className="profile-photo">
            <img src={portrait} width="630" height="840" alt={profile.name + ' taking a mirror selfie'} />
          </figure>

          <div className="profile-identity">
            <h2 id="profile-file-title">{profile.name}</h2>
            <p>{profile.title} <span aria-hidden="true">·</span> {profile.location}</p>
          </div>

          <div className="profile-bio">
            <p>{profile.bio[0]}</p>
            <dl className="about-facts">
              {profile.stats.filter(({ label }) => label !== 'Status').map(({ label, value }) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <div className="profile-details">
          <section className="profile-contact" id="contact" tabIndex={-1} aria-labelledby="profile-contact-heading">
            <h3 id="profile-contact-heading">Let’s have a <em>matcha.</em></h3>
            <p>For research, collaborations, or just a hello.</p>

            <address className="contact-links">
              <div className="contact-emails">
                {emailAddresses.map(email => <a key={email} href={'mailto:' + email}>{email}</a>)}
              </div>
              <div className="contact-socials">
                <a href={profile.socialLinks.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href="https://www.linkedin.com/in/fatima-ali-029916390" target="_blank" rel="noreferrer">LinkedIn</a>
                <a href="https://canva.link/cnz6ekky5i8u8mn" target="_blank" rel="noreferrer">Résumé</a>
              </div>
            </address>
          </section>

          <section className="experience" aria-labelledby="profile-experience-heading">
            <h3 id="profile-experience-heading">Work experience</h3>
            <ul>
              {experience.map(item => <li key={item}>{item}</li>)}
            </ul>
          </section>
        </div>

        <div className="profile-interests">
          <div className="interests-note">
            <h3>Hyperfixations</h3>
            <p>3D Printing, Journaling with Hobonichis and Buying useless trinkets I'll definetly never end up using ;0</p>
          </div>
          <figure className="portrait-print">
            <a href={import.meta.env.BASE_URL + 'figma_node_4_75.png'} target="_blank" rel="noreferrer" aria-label="View full-size ASCII portrait">
              <img src={asciiPortrait} width="1040" height="518" loading="lazy" decoding="async" alt={profile.name + ' rendered in ASCII characters'} />
            </a>
          </figure>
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
      </div>
    </dialog>
  );
}
