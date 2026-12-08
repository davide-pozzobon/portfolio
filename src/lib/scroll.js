// Scorre la pagina fino alla sezione indicata (per id) e le dà il focus,
// così funziona anche per chi naviga da tastiera.
// Non usa "#id" nell'indirizzo: quella parte è riservata ai link diretti dei progetti.
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}
