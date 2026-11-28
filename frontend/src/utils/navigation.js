/** Intercepts unmodified primary clicks on internal links for SPA navigation. */
export function handleClientNavigation(event, href, onNavigate) {
  if (!onNavigate || !href.startsWith('/')) return;
  if (
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  ) {
    return;
  }
  event.preventDefault();
  onNavigate(href);
}
