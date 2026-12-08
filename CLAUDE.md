# Portfolio Davide Pozzobon — regole per Claude

## Utente
- Davide è Business Analyst, non programmatore: spiegare le scelte tecniche in modo semplice.
- Risposte sintetiche, sincere e critiche. Mai informazioni inventate.
- Si lavora per piani: nessun passo successivo senza approvazione esplicita.

## Regole assolute
- Mai nomi di aziende o clienti: testi, alt delle immagini, nomi file, commit, commenti.
  Usare descrizioni anonime ("azienda software", "studio professionale", "compagnia assicurativa").
- Mai inventare dati professionali (KPI, risultati, ruoli). Segnaposto sempre marcati [PROVVISORIO].
- Niente download del CV.
- Email: mai in chiaro nel codice, solo in forma offuscata (src/lib).
- Non pubblicare senza approvazione esplicita. Il sito si pubblica solo da `main` (GitHub Action).
- Su `main` si scrive SOLO tramite pull request approvata da Davide. Mai push diretti su `main`.
- Fase di sviluppo: `noindex` in index.html e fascia "Anteprima di sviluppo" attiva; si tolgono solo al lancio.
- Repo PUBBLICO: codice, testi e cronologia sono visibili a tutti. Mai credenziali o dati riservati.
- Solo librerie/servizi gratuiti; segnalare prima qualsiasi costo. Evitare dipendenze superflue.
- Immagini: una sola per progetto, definita nei dati, usata in card e approfondimento. No stock con watermark, no loghi altrui.

## Architettura
- React + Vite, base path `/portfolio/` (sito su davide-pozzobon.github.io/portfolio/).
- Testi e dati SOLO in `src/content/it/` (pronto per `en/`). Mai testi scritti nei componenti.
- Colori, font, spaziature, raggi, effetti SOLO in `src/theme/theme.css`.
- Un progetto nuovo = una voce in `projects.js` / `ailab.js` + immagine. Nessun componente da modificare.
- Ogni progetto ha `id` = link diretto `#id`.

## Qualità (sempre)
- Smartphone curato quanto il desktop. Accessibilità: tastiera, focus visibili, alt, etichette.
- Rispettare "movimento ridotto". Nessuna informazione solo via hover.
- A fine passo: `npm run build` ok, screenshot 1440px e 390px, commit e push sul branch di lavoro.

## Comandi
- `npm install` · `npm run dev` (anteprima locale) · `npm run build` · `npm run preview`

## Riferimenti
- Specifiche complete: docs/requisiti.md (decisioni aperte: §11; decisioni di sviluppo: appendice finale).
- Decisioni 07/12/2026: espansione sul posto a larghezza piena con "Riduci finestra" ben visibile;
  titoli progetto del mockup sì, KPI finti; bolle con fisica come blocco separato; "Indietro" del browser chiude il progetto.
