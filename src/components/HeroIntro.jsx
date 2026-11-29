import React, { useEffect, useRef, useState } from 'react';
import { isTypingSoundReady, playTypingSound, prepareTypingSound } from '../utils/soundEffects';

const reducedMotion = '(prefers-reduced-motion: reduce)';
const greeting = 'Hi, I’m ';

function TypedText({ text, visible }) {
  return (
    <>
      {text.slice(0, visible)}
      <span className="hero-typing-pending">{text.slice(visible)}</span>
    </>
  );
}

export default function HeroIntro({ profile, onNavigate, soundEnabled }) {
  const [firstName, ...rest] = profile.name.split(' ');
  const lastName = rest.join(' ');
  const heading = greeting + profile.name + '.';
  const firstLineLength = greeting.length + firstName.length;
  const availability = profile.stats.find(({ label }) => label === 'Status')?.value;
  const [visible, setVisible] = useState(0);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    const preference = window.matchMedia(reducedMotion);
    const earliestStart = performance.now() + 210;
    let next = 0;
    let timer;
    let audioWaitTimer;
    let started = false;
    let playSound = false;

    function stopTyping() {
      started = true;
      window.clearTimeout(audioWaitTimer);
      window.clearTimeout(timer);
    }

    function finishWithoutMotion() {
      if (preference.matches) {
        stopTyping();
        setVisible(heading.length);
      }
    }

    function typeNext() {
      if (playSound && soundEnabledRef.current) playTypingSound(heading[next]);

      next += 1;
      setVisible(next);

      if (next < heading.length) {
        const delay = next === firstLineLength ? 110 : 56 + (next % 3) * 10;
        timer = window.setTimeout(typeNext, delay);
      }
    }

    function startTyping() {
      if (started) return;
      started = true;
      window.clearTimeout(audioWaitTimer);
      timer = window.setTimeout(() => {
        playSound = soundEnabledRef.current && isTypingSoundReady();
        typeNext();
      }, Math.max(0, earliestStart - performance.now()));
    }

    if (preference.matches) {
      finishWithoutMotion();
    } else {
      const loadingAudio = soundEnabledRef.current ? prepareTypingSound() : undefined;
      if (loadingAudio) {
        // Give the recording a brief head start without waiting on a slow request.
        audioWaitTimer = window.setTimeout(startTyping, 600);
        loadingAudio.then(startTyping);
      } else {
        startTyping();
      }
    }

    preference.addEventListener('change', finishWithoutMotion);
    return () => {
      stopTyping();
      preference.removeEventListener('change', finishWithoutMotion);
    };
  }, [firstLineLength, heading]);

  return (
    <div className="hero-copy">
      <p className="eyebrow hero-eyebrow">{profile.title}</p>
      <h1 id="hero-heading" aria-label={heading}>
        <span aria-hidden="true">
          <span className="hero-typed-name"><TypedText text={greeting} visible={visible} /></span>
          <em className="hero-typed-name"><TypedText text={firstName} visible={Math.max(0, visible - greeting.length)} /></em><br />
          <span className="hero-typed-name"><TypedText text={lastName} visible={Math.max(0, visible - firstLineLength - 1)} /></span>
          <span className={'hero-period' + (visible < heading.length ? ' hero-typing-pending' : '')}>.</span>
        </span>
      </h1>
      <p className="hero-intro">{profile.tagline}</p>
      <div className="hero-actions">
        <a className="primary-button" href="#disk-projects" onClick={onNavigate}>Explore my work</a>
      </div>
      {availability && <p className="availability"><span />{availability}</p>}
    </div>
  );
}
