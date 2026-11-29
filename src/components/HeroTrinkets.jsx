import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import sonny from '../assets/trinkets/sonny.webp';
import lily from '../assets/trinkets/green-lily.webp';
import orchid from '../assets/trinkets/green-orchid.webp';
import icedMatcha from '../assets/trinkets/iced-matcha.webp';
import matchaBowl from '../assets/trinkets/matcha-bowl.webp';
import miffyBottle from '../assets/trinkets/miffy-bottle.webp';
import miffyPlush from '../assets/trinkets/miffy-plush.webp';
import miffyStamp from '../assets/trinkets/miffy-stamp.webp';
import smiskiLaptop from '../assets/trinkets/smiski-laptop.webp';
import smiskiResting from '../assets/trinkets/smiski-resting.webp';
import lotusFan from '../assets/trinkets/lotus-fan.webp';
import calico from '../assets/trinkets/calico-rabbit.webp';
import dango from '../assets/trinkets/bunny-dango.webp';
import milkDrinks from '../assets/trinkets/milk-drinks.webp';
import foldingFan from '../assets/trinkets/folding-fan.webp';
import matchaCake from '../assets/trinkets/matcha-cake.webp';
import camera from '../assets/trinkets/pink-camera.webp';
import biscuitTin from '../assets/trinkets/biscuit-tin.webp';
import greenClock from '../assets/trinkets/green-clock.webp';
import tamagotchi from '../assets/trinkets/pink-tamagotchi.webp';
import floralCd from '../assets/trinkets/floral-cd.webp';
import fishcake from '../assets/trinkets/pink-fishcake.webp';

const reactionId = 'trinket-reaction';
const reducedMotion = '(prefers-reduced-motion: reduce)';

const trinkets = [
  {
    name: 'lily',
    label: 'Make the green lily sway',
    src: lily,
    width: 514,
    height: 486,
    peak: 'rotate(-18deg) scale(1.04)',
    rebound: 'rotate(8deg)'
  },
  {
    name: 'laptop',
    label: 'Make the laptop Smiski hop',
    src: smiskiLaptop,
    width: 350,
    height: 500,
    peak: 'translateY(-19px) rotate(-11deg)',
    rebound: 'translateY(2px) rotate(5deg)'
  },
  {
    name: 'plush',
    label: 'Make the Miffy plush bounce',
    src: miffyPlush,
    width: 257,
    height: 351,
    peak: 'translateY(-16px) scale(1.05, .94)',
    rebound: 'translateY(1px) scale(.93, 1.06)'
  },
  {
    name: 'bottle',
    label: 'Make the Miffy bottle swing',
    src: miffyBottle,
    width: 313,
    height: 386,
    peak: 'rotate(17deg)',
    rebound: 'rotate(-12deg)'
  },
  {
    name: 'resting',
    label: 'Make the resting Smiski stretch',
    src: smiskiResting,
    width: 459,
    height: 291,
    peak: 'translateX(-8px) rotate(-9deg) scale(1.07, .95)',
    rebound: 'translateX(3px) rotate(5deg)'
  },
  {
    name: 'matcha',
    label: 'Make the iced matcha wobble',
    src: icedMatcha,
    width: 248,
    height: 373,
    peak: 'translateY(-8px) rotate(-13deg)',
    rebound: 'translateY(-3px) rotate(9deg)'
  },
  {
    name: 'orchid',
    label: 'Make the green orchid flutter',
    src: orchid,
    width: 485,
    height: 399,
    peak: 'translateY(-10px) rotate(14deg) scale(1.08)',
    rebound: 'rotate(-8deg)'
  },
  {
    name: 'bowl',
    label: 'Make the matcha bowl swirl',
    src: matchaBowl,
    width: 354,
    height: 342,
    peak: 'rotate(20deg) scale(1.04)',
    rebound: 'rotate(-11deg)'
  },
  {
    name: 'stamp',
    label: 'Make the Miffy stamp pop',
    src: miffyStamp,
    width: 353,
    height: 352,
    peak: 'translateY(-14px) rotate(-12deg) scale(1.12)',
    rebound: 'rotate(7deg) scale(.94)'
  },
  {
    name: 'lotus-fan',
    label: 'Make the lotus fan swish',
    src: lotusFan,
    width: 252,
    height: 453,
    peak: 'rotate(-16deg) translateY(-5px)',
    rebound: 'rotate(9deg)'
  },
  {
    name: 'calico',
    label: 'Make the Calico rabbit hop',
    src: calico,
    width: 236,
    height: 395,
    peak: 'translateY(-18px) rotate(9deg)',
    rebound: 'translateY(2px) rotate(-5deg)'
  },
  {
    name: 'dango',
    label: 'Make the bunny dango twirl',
    src: dango,
    width: 250,
    height: 289,
    peak: 'rotate(22deg) translateY(-7px)',
    rebound: 'rotate(-10deg)'
  },
  {
    name: 'drinks',
    label: 'Make the milk drinks clink',
    src: milkDrinks,
    width: 367,
    height: 290,
    peak: 'translateY(-8px) rotate(-8deg)',
    rebound: 'translateX(4px) rotate(6deg)'
  },
  {
    name: 'folding-fan',
    label: 'Make the folding fan flutter',
    src: foldingFan,
    width: 414,
    height: 248,
    peak: 'translateY(-10px) rotate(11deg) scale(1.05)',
    rebound: 'rotate(-7deg)'
  },
  {
    name: 'cake',
    label: 'Make the matcha cake bounce',
    src: matchaCake,
    width: 274,
    height: 349,
    peak: 'translateY(-12px) scale(1.05, .94)',
    rebound: 'scale(.96, 1.04)'
  },
  {
    name: 'camera',
    label: 'Make the pink camera jiggle',
    src: camera,
    width: 390,
    height: 227,
    peak: 'translateX(-5px) rotate(-10deg)',
    rebound: 'translateX(4px) rotate(7deg)'
  },
  {
    name: 'biscuit-tin',
    label: 'Make the biscuit tin bounce',
    src: biscuitTin,
    width: 374,
    height: 455,
    peak: 'translateY(-12px) rotate(-7deg)',
    rebound: 'translateY(2px) rotate(4deg)'
  },
  {
    name: 'clock',
    label: 'Make the alarm clock shake',
    src: greenClock,
    width: 280,
    height: 352,
    peak: 'translateX(-5px) rotate(-9deg)',
    rebound: 'translateX(5px) rotate(8deg)'
  },
  {
    name: 'tamagotchi',
    label: 'Make the Tamagotchi hop',
    src: tamagotchi,
    width: 377,
    height: 368,
    peak: 'translateY(-13px) rotate(8deg)',
    rebound: 'translateY(2px) rotate(-5deg)'
  },
  {
    name: 'cd',
    label: 'Make the floral CD sway',
    src: floralCd,
    width: 340,
    height: 335,
    peak: 'rotate(11deg) scale(1.04)',
    rebound: 'rotate(-7deg)'
  },
  {
    name: 'fishcake',
    label: 'Make the pink fishcake twirl',
    src: fishcake,
    width: 274,
    height: 271,
    peak: 'rotate(-18deg) translateY(-5px)',
    rebound: 'rotate(10deg)'
  }
];

function playTrinket(event, { peak, rebound }, motionPaused) {
  const image = event.currentTarget.querySelector('img');
  image.getAnimations().find(animation => animation.id === reactionId)?.cancel();

  if (motionPaused || window.matchMedia(reducedMotion).matches) {
    image.animate([{ opacity: 1 }, { opacity: .7 }, { opacity: 1 }], { id: reactionId, duration: 240 });
    return;
  }

  image.animate([
    { transform: 'none' },
    { transform: peak, offset: .34 },
    { transform: rebound, offset: .68 },
    { transform: 'none' }
  ], { id: reactionId, duration: 620, easing: 'ease-in-out' });
}

export default function HeroTrinkets({ children, onOpenProfile }) {
  const layerRef = useRef(null);
  const [motionPaused, setMotionPaused] = useState(false);
  const motionLabel = motionPaused ? 'Resume collage motion' : 'Pause collage motion';

  useEffect(() => {
    const layer = layerRef.current;
    const preference = window.matchMedia(reducedMotion);
    let frame = 0;
    let previousProgress;

    function update() {
      frame = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / 480));

      if (progress !== previousProgress) {
        layer.style.setProperty('--trinket-scroll', progress);
        previousProgress = progress;
      }
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function stop() {
      window.removeEventListener('scroll', scheduleUpdate);
      window.cancelAnimationFrame(frame);
      frame = 0;
      previousProgress = undefined;
    }

    function syncPreference() {
      stop();
      if (preference.matches) {
        layer.style.removeProperty('--trinket-scroll');
      }
      if (preference.matches || motionPaused) {
        layer.getAnimations({ subtree: true })
          .filter(animation => animation.id === reactionId)
          .forEach(animation => animation.cancel());
        return;
      }
      window.addEventListener('scroll', scheduleUpdate, { passive: true });
      scheduleUpdate();
    }

    syncPreference();
    preference.addEventListener('change', syncPreference);

    return () => {
      stop();
      preference.removeEventListener('change', syncPreference);
    };
  }, [motionPaused]);

  return (
    <div ref={layerRef} className="hero-trinkets" data-motion-paused={motionPaused}>
      {children}
      <button
        type="button"
        className="hero-motion-toggle"
        aria-label={motionLabel}
        title={motionLabel}
        onClick={() => setMotionPaused(paused => !paused)}
      >
        {motionPaused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
      </button>
      <button type="button" className="hero-profile-cover" id="profile-cover" aria-haspopup="dialog" aria-controls="profile-file" onClick={onOpenProfile}>
        <img src={sonny} width="334" height="491" alt="" draggable={false} />
        <span>Open me</span>
      </button>
      {trinkets.map(trinket => (
        <button
          key={trinket.name}
          type="button"
          className={'hero-trinket hero-trinket-' + trinket.name}
          aria-label={trinket.label}
          onClick={event => playTrinket(event, trinket, motionPaused)}
        >
          <span className="hero-trinket-art">
            <img src={trinket.src} width={trinket.width} height={trinket.height} alt="" draggable={false} />
          </span>
        </button>
      ))}
    </div>
  );
}
