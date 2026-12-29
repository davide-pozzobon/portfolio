# Portfolio Davide Pozzobon — regole per Claude

## Utente
- Davide è Business Analyst, non programmatore: spiegare le scelte tecniche in modo semplice.
- Risposte sintetiche, sincere e critiche. Mai informazioni inventate.
- Si lavora per piani: nessun passo successivo senza approvazione esplicita.
- Comunica con Davide sempre in italiano, anche quando lavori su testi in inglese.

## Regole assolute
- Mai nomi di aziende o clienti: testi, alt delle immagini, nomi file, commit, commenti.
  Usare descrizioni anonime ("azienda software", "studio professionale", "compagnia assicurativa").
  ECCEZIONE (decisione 10/12/2026): nella timeline del "Chi sono" (`content/*/about.js`) i datori
  di lavoro sono nominati. MAI nei Progetti / AI Lab (testi, immagini, alt, nomi file), né in commit e commenti.
  ECCEZIONE per i Progetti (decisione 23/12/2026): sono ammessi i nomi di associazioni di categoria e di software
  presenti nei testi approvati (`content/*/projects.js`, `content/*/ailab.js`) e nell'elenco strumenti (`content/*/tools.js`). Aziende e clienti restano anonimi.
- I testi di Progetti e AI Lab sono definitivi, forniti da Davide: non riformularli; segnalare gli errori, non correggerli.
  I Word di origine non vanno mai nel repository.
- Mai inventare dati professionali (KPI, risultati, ruoli). Segnaposto sempre marcati [PROVVISORIO].
- Niente download del CV.
- Email: mai in chiaro in file, documenti, commit, PR o screenshot nel repository. Solo codificata (`npm run encode-email`),
  salvata una volta sola in `content/it/contact.js` (l'inglese la riprende da lì).
- Non pubblicare senza approvazione esplicita. Il sito si pubblica solo da `main` (GitHub Action).
- Su `main` si scrive SOLO tramite pull request. Mai push diretti su `main`.
  A fine lavoro, dopo i test, Claude apre la PR e si ferma: il merge lo fa Davide (il sito è condiviso).
- Fase di sviluppo conclusa (28/12/2026): niente più `noindex` né fascia "Anteprima di sviluppo". Il sito è visibile ai motori di ricerca.
  Il badge "Provvisorio" (`DraftBadge`) resta nel codice, spento: compare solo con `draft: true` nei dati.
- Repo PUBBLICO: codice, testi e cronologia sono visibili a tutti. Mai credenziali o dati riservati.
- Solo librerie/servizi gratuiti; segnalare prima qualsiasi costo. Evitare dipendenze superflue.
- Immagini: una sola per progetto, definita nei dati, usata in card e approfondimento. No stock con watermark, no loghi altrui
  (eccezioni: i loghi degli strumenti nelle bolle, vedi Tools; i simboli di Excel e Power BI nell'immagine 13, decisione 28/12/2026).

## Architettura
- React + Vite, base path `/portfolio/` (sito su davide-pozzobon.github.io/portfolio/).
- Testi e dati SOLO in `src/content/it/` e `src/content/en/`. Mai testi scritti nei componenti.
- Bilingue IT/EN: i componenti leggono i testi con `useContent('nome-file')` (hooks/useLanguage.jsx).
  Se in `en/` manca un file o un blocco, si mostra quello italiano. Stessa struttura e stessi `id` nelle due lingue.
- Lingua: `?lang=it|en` nell'URL vince; altrimenti browser italiano → IT, tutto il resto → EN.
  Il pulsante IT/EN aggiorna solo `?lang` nell'URL (nessun salvataggio nel browser); funziona insieme a `#id`.
- Timeline "Chi sono": lavoro (azienda → descrizione → ruoli con pill dell'anno) e Formazione affiancate,
  allineate per anno in automatico (`lib/timelineRows.js`); sotto 900px la Formazione va sotto.
  Formazione: periodo `start`/`end`, due pill per titolo: anno di fine in alto, testo in mezzo lungo il segmento oro,
  anno di inizio in basso allineato alle pill del lavoro (linea non in scala; il testo può allungare la colonna lavoro
  tra due aziende). Stessa logica su telefono. Nessuna intestazione visibile, colore `--color-edu` (oro tenue).
  Scorrendo, la pill dell'anno nella fascia centrale dello schermo si illumina e poi si spegne piano (`hooks/useCenterBand.js`,
  attributo `data-year`); la timeline resta sempre tutta visibile. "Oggi" non si illumina.
- "Off-duty" (`about.js`): etichetta + 4 interessi con icona (`icon`, `tone`); su telefono uno per riga.
- Logo "DP.": unico originale `public/favicon.svg` (lettere in tracciati), usato da barra in alto, scheda del browser e preferiti.
  `public/apple-touch-icon.png` (iPhone) è una copia generata: quando l'SVG cambia, va RIGENERATO da lì, 180×180,
  fondo pieno #0c0c10 senza trasparenze (iPhone arrotonda da solo). Nessuna libreria nel progetto: basta uno screenshot
  dell'SVG a 180×180 su fondo #0c0c10 con il browser di prova (Playwright, già presente nell'ambiente di Claude).
- Titolo della pagina, descrizione e anteprima del link (Open Graph) in `index.html`, solo in italiano. Immagine: `public/anteprima-link.jpg`
  (1200×630), da non modificare.
- Barra in alto fissa (sticky), altezza nel token `--header-height`; `scroll-padding-top` in global.css tiene
  link `#id` e sezioni sotto la barra. Ogni nuovo elemento fisso/sticky deve tenerne conto (z-index barra 40, "Torna su" 50).
- Colori, font, spaziature, raggi, effetti SOLO in `src/theme/theme.css`.
- Un progetto nuovo = una voce in `projects.js` / `ailab.js` (in `it/` e `en/`, stesso `id` e stesso ordine) + immagine.
  Nessun componente da modificare.
- Progetti: Card (`summary`), Sfida, Obiettivi, Il mio contributo, Soluzione, Competenze e strumenti; sotto il titolo solo
  la categoria. AI Lab: L'idea, Cosa fa, Come l'ho realizzato, Tecnologie e strumenti; metriche e link facoltativi.
  Un blocco può essere un testo o un elenco `[{ label, text }]`.
- Hero, indicatori (`site.js`) e Contatti (`contact.js`): testi definitivi IT/EN, non riformulare.
  "15 progetti reali" / "15 real projects" è scritto a mano: aggiornarlo nelle due lingue se cambia il numero dei progetti professionali.
  Contatti: solo email, LinkedIn e GitHub (niente Instagram e Facebook).
- Ritratto della Hero (`HeroPortrait.jsx`, file in `assets/images/hero/`): video muto di 12 s in loop, parte da solo.
  SCELTA VOLUTA (28/12/2026): l'utente non può interagire. Nessun controllo o pausa; clic, tocco, tasto destro, picture-in-picture
  e tastiera non fanno nulla. Non aggiungere un pulsante di pausa (limite noto: WCAG 2.2.2).
  La foto (primo fotogramma, stessa inquadratura) copre il video finché non parte; resta lei con errore, risparmio energetico,
  movimento ridotto o risparmio dati. Non modificare né ricomprimere i file.
  Inquadratura `center bottom`: figura al centro, mano alzata (secondo 2,5) e testa sempre intere. Su PC testo e video hanno la stessa
  larghezza; fino a 1100px testo sopra e video sotto (16:9; telefono 4:3.4). Su PC il riquadro è alto circa 466px in italiano:
  Due pulsanti affiancati ("Contattami", "Vedi i progetti"): devono restare sulla stessa riga.
  Se cresce (testi più lunghi, più spazio interno) la mano si taglia. Ricontrollare a 1101px, dove il margine è di soli 8px circa.
- Segnaposto non più usati ma da NON eliminare: `assets/images/portrait-placeholder.svg` e `assets/images/projects/segnaposto.svg`.
- Inglese completo: ogni testo nuovo va scritto in `it/` e `en/`, comprese le etichette per lettori di schermo.
- Metriche: da 1 a 4 per progetto, le prime 2 sulla card. Numeri nel formato della lingua: IT `1.200.000`, `600.000+ €`;
  EN `1,200,000`, `€600,000+`. Il contatore (`lib/countUp.js`) riconosce entrambi; valori con due numeri restano fissi.
- Skills e Tools: testi definitivi IT/EN (25 competenze, 18 strumenti); titolo e nomi delle aree in inglese in entrambe le lingue.
  Sono due sezioni separate: il titolo di Tools sta fuori dal riquadro delle bolle, uguale agli altri.
- Uno strumento nuovo = una voce in `tools.js` (in `it/` e `en/`, stesso `id` e stesso ordine): `name`, `size` e
  `logo` (file in `assets/logos/`, senza .svg) oppure `glyph` + `color` (segno disegnato in `ui/ToolGlyph.jsx`).
  Loghi ufficiali ammessi (decisione 23/12/2026): solo SVG con licenza libera, colori originali, schiariti se troppo scuri;
  ogni file va registrato in `assets/logos/LICENZE.md`. L'attribuzione a selfh.st nel footer (`credits`) è obbligatoria.
- Competenze ed etichette dei progetti non devono sembrare pulsanti: niente bordi visibili né effetti al passaggio del mouse.
- Bolle: devono stare tutte nel riquadro senza sovrapporsi, coi nomi interi, anche su telefono (misure in `theme.css`; l'altezza
  cresce da sola). Lo sfalsamento verticale (`OFFSETS` in Tools.jsx) resta sotto metà dello spazio tra le righe.
- Immagini dei progetti: definitive (28/12/2026), in `assets/images/projects/`, WebP 1920×1080. Nome: numero + id (`01-invoice-automation.webp`);
  AI Lab con prefisso `ailab-`. Non modificarle, rinominarle o ricomprimerle.
  Uguali nelle due lingue, tranne `06-marketplace`, `12-funded-innovation` e `ailab-02-portfolio-mano` (contengono testo):
  `-ita` in `it/`, `-eng` in `en/`.
  Card 16:10 (taglia un po' i lati); approfondimento e popup 16:9, immagine sempre intera (`.detailMedia`).
  Nessun progetto usa più il segnaposto; il componente `ui/ImagePlaceholder.jsx` resta per progetti futuri (`imagePlaceholder` nei dati).
- Ogni progetto ha `id` = link diretto `#id`.
- Statistiche delle visite: GoatCounter (gratuito), solo uno script `async` in fondo a `index.html`; nessuna libreria, nessun
  contatore visibile. Pannello: davide-pozzobon.goatcounter.com. `path` fisso `/portfolio/`: le visite con e senza `?lang` si contano
  insieme (quindi niente dettaglio per lingua o progetto). Se lo script è bloccato il sito funziona come prima.
  Per escludere le proprie visite: aprire in una scheda nuova `…/portfolio/#toggle-goatcounter`, una volta per browser e dispositivo;
  riaprirlo riattiva il conteggio. `useProjectRoute.jsx` ripulisce questo `#` solo a pagina caricata: non anticiparlo,
  altrimenti GoatCounter non lo legge. Nessun progetto può avere `id` uguale a `toggle-goatcounter`.
- Privacy (`privacy.js`): testo definitivo IT/EN, non riformulare. Si apre dal pulsante "Privacy" in fondo alla riga dei loghi nel footer.
  Deve restare vero: se una modifica tocca cookie, statistiche, hosting, moduli o servizi esterni, avvisare Davide prima.
  Popup `ui/PrivacyDialog.jsx`: usa lo stile di `ProjectDialog.module.css`, ma la logica della finestra è una copia di `ProjectDialog.jsx`
  (scelta di Davide, 29/12/2026): una correzione in uno va riportata nell'altro. `useDialogHistory` è in comune.
- "Il mio metodo" (`method.js`): testi definitivi IT/EN. Fasi: Analisi, Progettazione, Realizzazione, Risultati (EN: Analysis,
  Design, Delivery, Results). Ogni fase ha `example: { text, projectId }`: il popup prende i testi da `projects.js`, mai duplicarli.
- Popup (`project/ProjectDialog.jsx`, `<dialog>` nativo): non cambia l'indirizzo (il `#id` è solo della sezione Progetti);
  X, Esc, clic fuori e "Indietro" passano dalla cronologia (`hooks/useDialogHistory.js`). IT/EN anche dentro il popup.
  Blocco dello scorrimento su `body`, mai su `html` (sposterebbe la barra fissa).
- Parti comuni a popup e approfondimento in `project/ProjectContent.jsx`: una modifica lì vale per entrambi.
- Metriche sulle card: valore sempre su una riga sola, almeno 32px tra le due (`--kpi-gap`).
- Linea e luce di "Il mio metodo" (`sections/MethodLight.jsx`): disegno calcolato sulla posizione dei quadrati (`data-tile`), senza fine,
  280px/s e scia 110px (in `theme.css`); ferma fuori schermo, assente con "movimento ridotto". Le icone dei titoli non si animano.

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
