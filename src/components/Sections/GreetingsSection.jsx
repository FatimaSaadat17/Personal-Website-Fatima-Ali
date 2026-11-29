import React, { useState, useEffect, useRef } from 'react';
import { sendGreeting, fetchGreetings } from '../../services/greetingService';
import { SectionHeading, TeaDrawing } from '../PortfolioDetails';

const stamps = [
  ['💌', 'Love letter'], ['⭐', 'Star'], ['🎸', 'Guitar'], ['🥞', 'Pancakes'],
  ['🤖', 'Robot'], ['💻', 'Laptop'], ['🌸', 'Blossom'], ['✨', 'Sparkles']
];
const initialForm = { name: '', email: '', message: '', stamp: stamps[0][0] };

export default function GreetingsSection() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ loading: false, success: false, error: null });
  const [greetingsList, setGreetingsList] = useState([]);
  const [source, setSource] = useState(null);
  const streamRef = useRef(null);

  async function loadData() {
    const result = await fetchGreetings();
    setGreetingsList(result.greetings);
    setSource(result.source);
  }

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (streamRef.current) {
      streamRef.current.scrollTop = streamRef.current.scrollHeight;
    }
  }, [greetingsList]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData(form => ({ ...form, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.name.trim() || !formData.message.trim()) {
      setStatus({ loading: false, success: false, error: 'Please enter your name and message.' });
      return;
    }

    setStatus({ loading: true, success: false, error: null });

    try {
      const result = await sendGreeting(formData);
      if (result.success) {
        setStatus({ loading: false, success: true, error: null });
        setFormData(initialForm);
        loadData();
      } else {
        setStatus({ loading: false, success: false, error: 'Couldn’t save your greeting.' });
      }
    } catch {
      setStatus({ loading: false, success: false, error: 'Couldn’t send your message.' });
    }
  }

  return (
    <section className="guestbook-section" id="disk-greetings" tabIndex={-1} aria-labelledby="guestbook-heading">
      <div className="site-shell utility-inner">
        <div className="utility-heading">
          <SectionHeading id="guestbook-heading" label="Guestbook" description="Leave a friendly note, a collaboration request, or a little feedback.">
            Leave a <em>note.</em>
          </SectionHeading>
          <TeaDrawing className="guestbook-drawing" />
        </div>

        <div className="utility-grid">
          <form onSubmit={handleSubmit} className="utility-form">
            <div className="form-pair">
              <label className="form-group">
                <span>Your name or handle</span>
                <input type="text" name="name" value={formData.name} onChange={handleChange} autoComplete="nickname" required />
              </label>

              <label className="form-group">
                <span>Email <span className="optional-label">(optional)</span></span>
                <input type="email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" />
              </label>
            </div>

            <fieldset className="stamp-field">
              <legend>Pick a stamp</legend>
              <div className="stamps-row">
                {stamps.map(([stamp, label]) => (
                  <button
                    type="button"
                    key={stamp}
                    aria-label={label}
                    aria-pressed={formData.stamp === stamp}
                    onClick={() => setFormData({ ...formData, stamp })}
                  >
                    <span aria-hidden="true">{stamp}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="form-group">
              <span>Message</span>
              <textarea name="message" rows={4} value={formData.message} onChange={handleChange} required />
            </label>

            {status.error && <p className="form-feedback error" role="alert">{status.error}</p>}
            <p className="form-feedback" role="status">{status.success && 'Your greeting was saved.'}</p>
            <button className="primary-button" type="submit" disabled={status.loading}>
              {status.loading ? 'Saving your note…' : 'Sign the guestbook'}
            </button>
          </form>

          <div className="greetings-feed">
            <div className="utility-panel-header">
              <h3 id="visitor-notes">Visitor notes</h3>
              <p className="eyebrow">{source ? greetingsList.length + (greetingsList.length === 1 ? ' entry' : ' entries') : 'Loading…'}</p>
            </div>
            {source === 'local' && <p className="feed-note">Showing the guestbook saved on this device.</p>}
            <div className="greetings-stream" ref={streamRef} tabIndex={0} role="region" aria-labelledby="visitor-notes">
              {greetingsList.map((greeting, index) => (
                <article key={greeting.id || index} className="greeting-entry">
                  <header>
                    <strong><span aria-hidden="true">{greeting.stamp || stamps[0][0]}</span> {greeting.name}</strong>
                    <time dateTime={greeting.timestamp}>{new Date(greeting.timestamp).toLocaleDateString()}</time>
                  </header>
                  <p>{greeting.message}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
