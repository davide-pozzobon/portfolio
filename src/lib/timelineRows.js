// Righe condivise della timeline "Chi sono" (lavoro | formazione), allineate per anno.
//
// Per ogni anno presente in almeno una colonna (dal più recente) ci sono due righe:
//   - "intestazione": nome e descrizione dell'azienda che inizia con quel ruolo (vuota altrove);
//   - "voce": la pill dell'anno con ruolo o titolo di studio.
// Le due colonne usano le stesse righe, quindi a parità di anno le pill sono alla stessa altezza.
// Una riga senza contenuto in entrambe le colonne ha altezza zero.
// I numeri di riga sono relativi agli elenchi (la riga 1 della griglia è quella di "Oggi" / "Formazione").

//
// Formazione: ogni titolo ha un periodo (start–end). Anche l'anno di fine entra tra gli anni:
// la sua riga è vuota (altezza zero) e segna la posizione in cui finisce il segmento colorato,
// tra gli anni vicini (es. 2024 tra 2025 e 2021). La linea non è in scala.

export function buildTimelineRows(work, education) {
  const years = [
    ...new Set([
      ...work.flatMap((company) => company.roles.map((r) => r.year)),
      ...education.flatMap((e) => [e.start, e.end]),
    ]),
  ].sort((a, b) => b - a);

  const headRow = (year) => 2 * years.indexOf(year) + 1;
  const entryRow = (year) => headRow(year) + 1;

  return {
    // Numero di righe degli elenchi (senza la riga delle etichette)
    count: years.length * 2,

    // Azienda: dalla sua riga di intestazione fino alla voce del ruolo più vecchio
    company(company) {
      const first = company.roles[0].year;
      const last = company.roles[company.roles.length - 1].year;
      return { start: headRow(first), end: entryRow(last) + 1 };
    },

    // Ruolo, relativo all'elenco dei ruoli della sua azienda (che parte subito sotto l'intestazione)
    role(company, year) {
      return entryRow(year) - headRow(company.roles[0].year);
    },

    // Titolo di studio: la voce (pill del periodo + testo) sta alla riga dell'anno di inizio
    education(item) {
      return entryRow(item.start);
    },

    // Segmento del periodo: dalla posizione dell'anno di fine fino alla riga della voce
    period(item) {
      return { start: headRow(item.end), end: entryRow(item.start) };
    },
  };
}
