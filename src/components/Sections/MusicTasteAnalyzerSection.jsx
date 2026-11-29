import React, { useState } from 'react';
import { Disc3 } from 'lucide-react';
import { analyzeMusicTaste } from '../../services/musicAnalyzerService';
import { SectionHeading } from '../PortfolioDetails';

const presets = [
  { label: 'Lo-Fi / Indie', tracks: ['Nujabes - Feather', 'Radiohead - Weird Fishes', 'Tame Impala - Let It Happen', 'Daft Punk - Digital Love', 'Mac Miller - Good News'] },
  { label: 'Neo-Soul / Rap', tracks: ['Tyler, The Creator - EARFQUAKE', 'Frank Ocean - Nights', 'Kendrick Lamar - Alright', 'SZA - Snooze', 'Childish Gambino - Redbone'] },
  { label: 'Shoegaze', tracks: ['Deftones - Rosemary', 'Slowdive - Alison', 'Cocteau Twins - Cherry-coloured Funk', 'My Bloody Valentine - When You Sleep', 'Whirr - Flashbacks'] },
  { label: 'Classical', tracks: ['Chopin - Nocturne Op.9 No.2', 'Debussy - Clair de Lune', 'Max Richter - On the Nature of Daylight', 'Ludovico Einaudi - Nuvole Bianche', 'Ravel - Pavane'] }
];

const emptyTracks = ['', '', '', '', ''];
const initialStatus = { loading: false, error: null };

function AnalysisResult({ result }) {
  return (
    <div className="music-analysis">
      <div className="archetype-banner">
        <p className="eyebrow">AI-generated analysis</p>
        <h4>{result.personalityType}</h4>
      </div>
      {result.traits?.length > 0 && (
        <>
          <h5>Dominant traits</h5>
          <ul className="trait-list">
            {result.traits.map((trait, index) => <li key={index}>{trait}</li>)}
          </ul>
        </>
      )}
      <h5>Sonic profile summary</h5>
      <p>{result.summary}</p>
      {Array.isArray(result.percentages) && result.percentages.length > 0 && (
        <div className="percentages">
          <h5>Vibe & personality spectrum</h5>
          {result.percentages.map((item, index) => {
            const value = Math.min(100, Math.max(0, Number(item.value) || 0));
            return (
              <div key={index} className="percentage-row">
                <div><span>{item.label}</span><span>{value}%</span></div>
                <div className="percentage-track" aria-hidden="true">
                  <div className="percentage-fill" style={{ width: value + '%' }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function MusicTasteAnalyzerSection() {
  const [name, setName] = useState('');
  const [songs, setSongs] = useState(emptyTracks);
  const [status, setStatus] = useState(initialStatus);
  const [result, setResult] = useState(null);
  const filledCount = songs.filter(song => song.trim()).length;

  function handleSongChange(index, value) {
    setSongs(songs.map((song, songIndex) => songIndex === index ? value : song));
  }

  function usePreset(tracks) {
    setSongs(tracks);
    setResult(null);
    setStatus(initialStatus);
  }

  function handleReset() {
    setName('');
    usePreset(emptyTracks);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const filled = songs.map(song => song.trim()).filter(Boolean);

    if (filled.length === 0) {
      setStatus({ loading: false, error: 'Please enter at least one song title.' });
      return;
    }

    setStatus({ loading: true, error: null });
    setResult(null);

    try {
      const response = await analyzeMusicTaste({ songs: filled, name });
      if (response.success && response.data) {
        setResult(response.data);
        setStatus(initialStatus);
      } else {
        setStatus({ loading: false, error: response.error || 'Failed to analyze tracks. Please try again.' });
      }
    } catch {
      setStatus({ loading: false, error: 'An unexpected error occurred. Please try again.' });
    }
  }

  return (
    <section className="site-shell page-section music-section" id="disk-music" tabIndex={-1} aria-labelledby="music-heading">
      <SectionHeading id="music-heading" label="Listening room" description="Add up to five favourite tracks for an AI take on your music taste. It might be brutally honest.">
        Music Taste <em>Analyzer.</em>
      </SectionHeading>

      <div className="utility-grid music-grid">
        <div>
          <div className="preset-row" aria-label="Track presets" role="group">
            {presets.map(({ label, tracks }) => (
              <button type="button" key={label} onClick={() => usePreset(tracks)} disabled={status.loading}>{label}</button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="utility-form">
            <label className="form-group">
              <span>Your name or handle <span className="optional-label">(optional)</span></span>
              <input type="text" name="listener" value={name} onChange={event => setName(event.target.value)} autoComplete="nickname" />
            </label>

            <fieldset className="tracks-field">
              <legend>Favourite tracks <span className="optional-label">(title and artist)</span></legend>
              <p className="track-counter eyebrow">{filledCount}/5 tracks</p>
              {songs.map((song, index) => (
                <label className="track-input" key={index}>
                  <span className="visually-hidden">Track </span><span className="eyebrow">0{index + 1}</span>
                  <input type="text" value={song} onChange={event => handleSongChange(index, event.target.value)} placeholder="Song title – artist" />
                </label>
              ))}
            </fieldset>

            {status.error && <p className="form-feedback error" role="alert">{status.error}</p>}
            <div className="music-form-actions">
              <button className="primary-button" type="submit" disabled={status.loading || filledCount === 0}>
                {status.loading ? 'Analyzing…' : 'Analyze my taste'}
              </button>
              {(filledCount > 0 || result) && <button type="button" className="text-button" onClick={handleReset} disabled={status.loading}>Reset</button>}
            </div>
          </form>
        </div>

        <div className="analysis-panel">
          <div className="utility-panel-header"><h3>Your music profile</h3></div>
          <p className="visually-hidden" role="status">
            {status.loading ? 'Analyzing your tracks.' : result ? 'Analysis ready. ' + result.personalityType : ''}
          </p>
          {result ? (
            <AnalysisResult result={result} />
          ) : (
            <div className="music-empty">
              <Disc3 className={status.loading ? 'disc-spinning' : undefined} size={76} strokeWidth={1.05} aria-hidden="true" />
              <p>{status.loading ? 'Listening to your picks…' : 'Your analysis appears here.'}</p>
              {!status.loading && <span>Enter at least one track or try a preset.</span>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
