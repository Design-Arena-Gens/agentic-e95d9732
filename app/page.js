"use client";
import { useMemo, useState } from 'react';

function buildReminder({ clientName, service, timeGap, discountPct, salonName, phoneNumber }) {
  const missing = [];
  if (!clientName) missing.push('client name');
  if (!service) missing.push('service');
  if (!timeGap) missing.push('time gap');
  if (discountPct === '' || discountPct === undefined || discountPct === null) missing.push('discount %');
  if (!salonName) missing.push('salon name');
  if (!phoneNumber) missing.push('phone number');

  if (missing.length > 0) {
    const list = missing.join(', ');
    return `Quick check ? could you share the ${list}? ??`;
  }

  const pct = String(discountPct).replace(/%$/, '');
  const cleanPct = Number.isNaN(Number(pct)) ? pct : Number(pct).toString();

  // Keep it short, warm, include up to 2 emojis
  return `Hi ${clientName}! It?s time for your ${service} (${timeGap}). Enjoy ${cleanPct}% off at ${salonName}. Call ${phoneNumber} to confirm ???`;
}

export default function Page() {
  const [clientName, setClientName] = useState('');
  const [service, setService] = useState('');
  const [timeGap, setTimeGap] = useState('');
  const [discountPct, setDiscountPct] = useState('');
  const [salonName, setSalonName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');

  const onGenerate = (e) => {
    e.preventDefault();
    const msg = buildReminder({ clientName, service, timeGap, discountPct, salonName, phoneNumber });
    setMessage(msg);
  };

  const isReady = useMemo(() => {
    return [clientName, service, timeGap, discountPct, salonName, phoneNumber].every(v => String(v).trim().length > 0);
  }, [clientName, service, timeGap, discountPct, salonName, phoneNumber]);

  return (
    <main className="container">
      <h1>Salon Reminder Assistant</h1>
      <form className="card" onSubmit={onGenerate}>
        <div className="grid">
          <label>
            <span>Client name</span>
            <input value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="e.g., Alex" />
          </label>
          <label>
            <span>Service</span>
            <input value={service} onChange={(e) => setService(e.target.value)} placeholder="e.g., haircut" />
          </label>
          <label>
            <span>Time gap</span>
            <input value={timeGap} onChange={(e) => setTimeGap(e.target.value)} placeholder="e.g., 6 weeks" />
          </label>
          <label>
            <span>Discount %</span>
            <input value={discountPct} onChange={(e) => setDiscountPct(e.target.value)} placeholder="e.g., 10" />
          </label>
          <label>
            <span>Salon name</span>
            <input value={salonName} onChange={(e) => setSalonName(e.target.value)} placeholder="e.g., Glow & Co." />
          </label>
          <label>
            <span>Phone number</span>
            <input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="e.g., (555) 123-4567" />
          </label>
        </div>
        <button type="submit">Generate</button>
        <p className="hint">Output shows only the final message or asks for missing details.</p>
      </form>

      {message && (
        <section className="output">
          <p className="message">{message}</p>
          <button className="copy" onClick={() => navigator.clipboard.writeText(message)}>Copy</button>
        </section>
      )}
    </main>
  );
}
