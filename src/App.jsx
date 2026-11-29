import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroTrinkets from './components/HeroTrinkets';
import ProfileDialog from './components/ProfileDialog';
import GreetingsSection from './components/Sections/GreetingsSection';
import MusicTasteAnalyzerSection from './components/Sections/MusicTasteAnalyzerSection';
import ProjectsSection from './components/Sections/ProjectsSection';
import SkillsSection from './components/Sections/SkillsSection';
import { portfolioData } from './data/portfolioData';
import { playDiskInsertSound, playHoverTick } from './utils/soundEffects';
import './App.css';

const { profile } = portfolioData;
const availability = profile.stats.find(({ label }) => label === 'Status')?.value;

const profileFragments = ['#disk-about', '#contact'];

function Hero({ onNavigate, onOpenProfile, profileDialogRef, onCloseProfile }) {
  const [firstName, ...lastName] = profile.name.split(' ');

  return (
    <section className="hero-banner" aria-labelledby="hero-heading">
      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">{profile.title}</p>
          <h1 id="hero-heading">Hi, I’m <em>{firstName}</em><br />{lastName.join(' ')}<span className="hero-period">.</span></h1>
          <p className="hero-intro">{profile.tagline}</p>
          <div className="hero-actions">
            <a className="primary-button" href="#disk-projects" onClick={onNavigate}>Explore my work</a>
          </div>
          {availability && <p className="availability"><span />{availability}</p>}
        </div>

        <HeroTrinkets portraitAlt={profile.name + ' taking a mirror selfie'} onOpenProfile={onOpenProfile} />
      </div>

      <div className="hero-index">
        <div className="site-shell hero-index-inner">
          <span>{profile.university}</span>
          <span>{profile.location}</span>
          <span>{profile.year}</span>
        </div>
      </div>

      <ProfileDialog dialogRef={profileDialogRef} onClose={onCloseProfile} />
    </section>
  );
}

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const profileDialog = useRef(null);
  const profileTrigger = useRef(null);

  useEffect(() => {
    function openBookmarkedProfile() {
      const { hash } = window.location;
      if (!profileFragments.includes(hash)) return;

      const dialog = profileDialog.current;
      if (!dialog.open) dialog.showModal();
      if (hash === '#contact') {
        dialog.querySelector('#contact').focus();
      } else {
        dialog.scrollTop = 0;
      }
    }

    openBookmarkedProfile();
    window.addEventListener('hashchange', openBookmarkedProfile);
    return () => window.removeEventListener('hashchange', openBookmarkedProfile);
  }, []);

  function toggleSound() {
    if (!soundEnabled) playDiskInsertSound();
    setSoundEnabled(!soundEnabled);
  }

  const onNavigate = soundEnabled ? playDiskInsertSound : () => {};

  function openProfile(event) {
    const dialog = profileDialog.current;
    profileTrigger.current = event.currentTarget;
    dialog.showModal();
    dialog.scrollTop = 0;
    onNavigate();
  }

  function closeProfile() {
    const { hash, pathname, search } = window.location;
    if (profileFragments.includes(hash)) {
      window.history.replaceState(window.history.state, '', pathname + search);
    }

    const trigger = profileTrigger.current;
    profileTrigger.current = null;

    if (trigger?.getClientRects().length) {
      trigger.focus({ preventScroll: true });
      return;
    }

    const fallback = document.getElementById(trigger ? 'navigation-toggle' : 'profile-cover');
    fallback?.focus();
  }

  return (
    <div id="top" tabIndex={-1}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar name={profile.name} onNavigate={onNavigate} onOpenProfile={openProfile} onHover={soundEnabled ? playHoverTick : undefined} />
      <main id="main-content" tabIndex={-1}>
        <Hero onNavigate={onNavigate} onOpenProfile={openProfile} profileDialogRef={profileDialog} onCloseProfile={closeProfile} />
        <ProjectsSection />
        <SkillsSection />
        <GreetingsSection />
        <MusicTasteAnalyzerSection />
      </main>

      <footer className="site-footer">
        <div className="site-shell footer-inner">
          <p>© {new Date().getFullYear()} {profile.name} <span>·</span> {profile.university}</p>
          <div className="footer-actions">
            <button type="button" className="sound-toggle" aria-pressed={soundEnabled} onClick={toggleSound}>
              {soundEnabled ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
              Site sounds
            </button>
            <a href="#top" onClick={onNavigate}>Back to top</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
