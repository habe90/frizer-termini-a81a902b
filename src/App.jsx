import { useMemo, useState } from 'react';
import { CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, MapPin, Scissors, Sparkles, UserRound, X } from 'lucide-react';

const services = [
  { id: 1, name: 'Feniranje', detail: 'Pranje, njega i stilizovanje', duration: '45 min', price: 25 },
  { id: 2, name: 'Žensko šišanje', detail: 'Konsultacija, pranje i feniranje', duration: '60 min', price: 40 },
  { id: 3, name: 'Farbanje izrasta', detail: 'Profesionalna boja i završna njega', duration: '90 min', price: 55 },
  { id: 4, name: 'Balayage', detail: 'Personalizovana tehnika i preljev', duration: '180 min', price: 120 },
  { id: 5, name: 'Svečana frizura', detail: 'Elegantna frizura po želji', duration: '75 min', price: 50 },
];

const slots = ['09:00', '10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00'];
const daysBs = ['ned', 'pon', 'uto', 'sri', 'čet', 'pet', 'sub'];
const monthsBs = ['januar', 'februar', 'mart', 'april', 'maj', 'juni', 'juli', 'august', 'septembar', 'oktobar', 'novembar', 'decembar'];

function getDates() {
  const result = [];
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  while (result.length < 14) {
    if (date.getDay() !== 0) result.push(new Date(date));
    date.setDate(date.getDate() + 1);
  }
  return result;
}

export default function App() {
  const dates = useMemo(getDates, []);
  const [service, setService] = useState(services[0]);
  const [dateIndex, setDateIndex] = useState(0);
  const [time, setTime] = useState('10:00');
  const [form, setForm] = useState({ name: '', phone: '' });
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(false);
  const selectedDate = dates[dateIndex];

  const dateLabel = `${daysBs[selectedDate.getDay()]}, ${selectedDate.getDate()}. ${monthsBs[selectedDate.getMonth()]}`;
  const unavailable = (slot, index) => (dateIndex * 3 + index) % 7 === 0;

  function submit(e) {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Unesite ime i prezime.';
    if (!/^[+\d][\d\s/-]{7,}$/.test(form.phone.trim())) next.phone = 'Unesite ispravan broj telefona.';
    setErrors(next);
    if (!Object.keys(next).length) setConfirmed(true);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Studio Lejla početna">
          <span className="brand-mark"><Scissors size={21} /></span>
          <span><strong>STUDIO LEJLA</strong><small>HAIR & BEAUTY</small></span>
        </a>
        <div className="location"><MapPin size={16} /> Sarajevo, BiH</div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="eyebrow"><Sparkles size={14} /> Vaš trenutak za sebe</div>
          <h1>Lijepa kosa počinje<br /><em>dobrim terminom.</em></h1>
          <p>Odaberite uslugu, pronađite vrijeme koje vam odgovara i rezervišite svoj termin u nekoliko koraka.</p>
          <div className="hero-badges"><span><Check size={15} /> Bez poziva</span><span><Check size={15} /> Brza potvrda</span></div>
        </section>

        <form className="booking-layout" onSubmit={submit}>
          <div className="booking-main">
            <section className="panel">
              <div className="section-heading"><span>01</span><div><h2>Odaberite uslugu</h2><p>Šta danas radimo za vas?</p></div></div>
              <div className="service-list">
                {services.map(item => (
                  <button type="button" className={`service-card ${service.id === item.id ? 'active' : ''}`} key={item.id} onClick={() => setService(item)}>
                    <span className="radio"><i /></span>
                    <span className="service-copy"><strong>{item.name}</strong><small>{item.detail} · {item.duration}</small></span>
                    <b>{item.price} KM</b>
                  </button>
                ))}
              </div>
            </section>

            <section className="panel">
              <div className="section-heading"><span>02</span><div><h2>Datum i vrijeme</h2><p>Odaberite slobodan termin.</p></div></div>
              <div className="date-nav">
                <button type="button" aria-label="Prethodni datum" onClick={() => setDateIndex(Math.max(0, dateIndex - 1))} disabled={dateIndex === 0}><ChevronLeft /></button>
                <strong>{monthsBs[selectedDate.getMonth()]} {selectedDate.getFullYear()}.</strong>
                <button type="button" aria-label="Sljedeći datum" onClick={() => setDateIndex(Math.min(dates.length - 1, dateIndex + 1))} disabled={dateIndex === dates.length - 1}><ChevronRight /></button>
              </div>
              <div className="dates">
                {dates.slice(Math.max(0, Math.min(dateIndex - 2, dates.length - 5)), Math.max(0, Math.min(dateIndex - 2, dates.length - 5)) + 5).map(date => {
                  const index = dates.findIndex(d => d.getTime() === date.getTime());
                  return <button type="button" key={date.toISOString()} className={index === dateIndex ? 'active' : ''} onClick={() => { setDateIndex(index); setTime(''); }}><small>{daysBs[date.getDay()]}</small><strong>{date.getDate()}</strong></button>;
                })}
              </div>
              <p className="slots-label"><Clock3 size={16} /> Slobodni termini</p>
              <div className="slots">
                {slots.map((slot, index) => {
                  const blocked = unavailable(slot, index);
                  return <button type="button" disabled={blocked} className={time === slot ? 'active' : ''} onClick={() => setTime(slot)} key={slot}>{slot}</button>;
                })}
              </div>
            </section>

            <section className="panel">
              <div className="section-heading"><span>03</span><div><h2>Vaši podaci</h2><p>Potvrdu rezervacije šaljemo na telefon.</p></div></div>
              <div className="fields">
                <label>Ime i prezime<div className={`input-wrap ${errors.name ? 'error' : ''}`}><UserRound size={18} /><input placeholder="npr. Amra Hadžić" value={form.name} onChange={e => setForm({...form, name: e.target.value})} /></div>{errors.name && <small className="error-text">{errors.name}</small>}</label>
                <label>Broj telefona<div className={`input-wrap ${errors.phone ? 'error' : ''}`}><span>+387</span><input inputMode="tel" placeholder="61 234 567" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} /></div>{errors.phone && <small className="error-text">{errors.phone}</small>}</label>
              </div>
            </section>
          </div>

          <aside className="summary">
            <p className="summary-kicker">VAŠA REZERVACIJA</p>
            <h2>Još samo jedan korak</h2>
            <div className="summary-item"><Scissors /><span><small>Usluga</small><strong>{service.name}</strong></span><b>{service.price} KM</b></div>
            <div className="summary-item"><CalendarDays /><span><small>Datum</small><strong>{dateLabel}</strong></span></div>
            <div className="summary-item"><Clock3 /><span><small>Vrijeme</small><strong>{time || 'Odaberite termin'}</strong></span></div>
            <div className="total"><span>Ukupno</span><strong>{service.price} KM</strong></div>
            <button className="submit" disabled={!time}>Potvrdi rezervaciju <ChevronRight size={19} /></button>
            <p className="fine-print">Besplatno otkazivanje do 24 sata prije termina.</p>
          </aside>
        </form>
      </main>

      <footer><span>© {new Date().getFullYear()} Studio Lejla</span><span>Grbavička 12, Sarajevo · +387 61 222 333</span></footer>

      {confirmed && <div className="modal-backdrop" role="dialog" aria-modal="true"><div className="modal"><button className="close" onClick={() => setConfirmed(false)}><X /></button><div className="success-icon"><Check /></div><p className="eyebrow">TERMIN JE REZERVISAN</p><h2>Vidimo se, {form.name.split(' ')[0]}!</h2><p>Vaša rezervacija za <strong>{service.name}</strong> je potvrđena.</p><div className="confirmation"><span><CalendarDays /> {dateLabel}</span><span><Clock3 /> {time}</span></div><p className="muted">Potvrdu ćemo poslati na broj {form.phone}.</p><button className="submit" onClick={() => setConfirmed(false)}>Uredu, hvala</button></div></div>}
    </div>
  );
}