import { useState, type FormEvent } from "react";

// Dati del B&B: cambia qui per adattarlo a ogni cliente
const R = {
  nome: "B&B La Finestra Blu",
  indirizzo: "Via dei Limoni 3, Firenze",
  email: "ciao@finestrablu.example",
  telefono: "055 000 0000",
};

const foto = (id: string) => `https://unsplash.com/photos/${id}/download?force=true&w=1400`;

const CAMERE = [
  { nome: "Camera Limone", posti: 2, prezzo: 95, id: "T6WRDVQBn8M", testo: "Luminosa, con poltrona accanto alla finestra." },
  { nome: "Camera Salvia", posti: 2, prezzo: 110, id: "G-EQoCI4a8Q", testo: "La più silenziosa, per dormire fino a tardi." },
  { nome: "Camera Terrazza", posti: 3, prezzo: 135, id: "kj4fRRj5Tqc", testo: "La più spaziosa, con un letto in più." },
];

const giorno = (piu: number, da = new Date()) => {
  const d = new Date(da);
  d.setDate(d.getDate() + piu);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export default function App() {
  const [camera, setCamera] = useState(CAMERE[0].nome);
  const [arrivo, setArrivo] = useState("");
  const [partenza, setPartenza] = useState("");
  const [inviata, setInviata] = useState(false);

  const scelta = CAMERE.find((c) => c.nome === camera)!;
  const notti = arrivo && partenza
    ? Math.max(0, Math.round((Date.parse(partenza) - Date.parse(arrivo)) / 86_400_000))
    : 0;

  const invia = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setInviata(true); // Demo: qui andrà la chiamata al tuo backend
  };

  return (
    <div className="pagina">
      <style>{css}</style>

      <aside id="prenota">
        <h1>{R.nome}</h1>
        <nav><a href="#camere">Camere</a><a href="#colazione">Colazione</a><a href="#dove">Dove siamo</a></nav>
        <form onSubmit={invia} onChange={() => setInviata(false)}>
          <label>Camera
            <select value={camera} onChange={(e) => setCamera(e.target.value)}>
              {CAMERE.map((c) => <option key={c.nome}>{c.nome}</option>)}
            </select>
          </label>
          <label>Arrivo
            <input type="date" required min={giorno(0)} value={arrivo}
              onChange={(e) => { setArrivo(e.target.value); if (partenza <= e.target.value) setPartenza(""); }} />
          </label>
          <label>Partenza
            <input type="date" required min={arrivo ? giorno(1, new Date(arrivo + "T12:00")) : giorno(1)}
              value={partenza} onChange={(e) => setPartenza(e.target.value)} />
          </label>
          <label>Email<input type="email" required autoComplete="email" /></label>
          <p className="totale">
            {notti ? `${notti} ${notti === 1 ? "notte" : "notti"}: ${notti * scelta.prezzo} €` : `Da ${scelta.prezzo} € a notte`}
          </p>
          <button>Richiedi la camera</button>
          {inviata && <p role="status">Richiesta registrata per la {camera}. È una demo: non viene inviata.</p>}
        </form>
      </aside>

      <main>
        <header style={{ backgroundImage: `url("${foto("T6WRDVQBn8M")}")` }}>
          <p>Tre camere, una colazione fatta in casa e Firenze fuori dalla porta.</p>
        </header>

        <section id="camere">
          <h2>Le camere</h2>
          {CAMERE.map((c) => (
            <article key={c.nome}>
              <img src={foto(c.id)} alt={c.nome} loading="lazy" />
              <div>
                <h3>{c.nome}</h3>
                <p>{c.testo}</p>
                <p>Fino a {c.posti} persone, {c.prezzo} € a notte</p>
                <a href="#prenota" onClick={() => { setCamera(c.nome); setInviata(false); }}>Scegli questa camera</a>
              </div>
            </article>
          ))}
        </section>

        <section id="colazione" className="giallo">
          <h2>La colazione</h2>
          <p>Dalle 8:00 alle 10:30: torte fatte in casa, pane fresco, marmellate, frutta di stagione e caffè della moka.</p>
        </section>

        <section id="dove">
          <h2>Dove siamo</h2>
          <p>{R.indirizzo}</p>
          <p><a href={`tel:${R.telefono.replace(/\s/g, "")}`}>{R.telefono}</a></p>
          <p><a href={`mailto:${R.email}`}>{R.email}</a></p>
          <p><a target="_blank" rel="noreferrer"
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(R.indirizzo)}`}>Indicazioni stradali</a></p>
          <iframe title="Mappa del B&B" loading="lazy"
            src={`https://www.google.com/maps?q=${encodeURIComponent(R.indirizzo)}&output=embed`} />
        </section>
      </main>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Gloock&family=Work+Sans:wght@400;600&display=swap');
:root { color-scheme: light; --blu:#1637a8; --limone:#ffe14d; --bianco:#fff; --inchiostro:#111a3a; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { display: block; background: var(--bianco); color: var(--inchiostro); font: 16px/1.6 'Work Sans', sans-serif; }
#root { width: 100%; max-width: none; margin: 0; text-align: left; border: 0; }
.pagina { display: grid; grid-template-columns: 340px 1fr; }
aside { background: var(--blu); color: var(--bianco); padding: 32px 28px; position: sticky; top: 0; height: 100vh; overflow-y: auto; }
h1, h2, h3 { font-family: Gloock, serif; font-weight: 400; line-height: 1.1; color: inherit; }
h1 { font-size: 2.6rem; margin: 0 0 16px; letter-spacing: 0; }
h2 { font-size: 2.8rem; margin-bottom: 24px; }
h3 { font-size: 1.7rem; margin-bottom: 8px; }
a { color: inherit; font-weight: 600; }
nav { display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap; }
form { display: grid; gap: 12px; }
label { display: grid; gap: 4px; font-weight: 600; }
input, select { width: 100%; padding: 10px; font: inherit; border: 0; background: #fff; color: var(--inchiostro); }
button { background: var(--limone); color: var(--inchiostro); border: 0; padding: 14px; font: 600 1rem 'Work Sans', sans-serif; cursor: pointer; }
.totale { font: 1.5rem Gloock, serif; }
:focus-visible { outline: 3px solid var(--limone); outline-offset: 2px; }
main { min-width: 0; }
header { min-height: 80vh; background: center / cover var(--inchiostro); display: flex; align-items: flex-end; }
header p { background: var(--limone); font: clamp(1.5rem, 3vw, 2.4rem)/1.25 Gloock, serif; padding: 24px 32px; max-width: 22ch; }
section { padding: 64px 6%; }
article { display: grid; grid-template-columns: 3fr 2fr; gap: 32px; align-items: center; margin-bottom: 40px; }
article:nth-of-type(even) img { order: 2; }
article img { width: 100%; aspect-ratio: 3 / 2; object-fit: cover; }
.giallo { background: var(--limone); }
.giallo p { font-size: 1.3rem; max-width: 45ch; }
iframe { width: 100%; height: 360px; border: 0; margin-top: 24px; }
@media (max-width: 860px) {
  .pagina, article { grid-template-columns: 1fr; }
  aside { position: static; height: auto; }
  article:nth-of-type(even) img { order: 0; }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
`;
