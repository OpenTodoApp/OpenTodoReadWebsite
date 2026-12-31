// What this website counts besides page views, with the self-hosted Umami: the same few events, with the same names, on
// the websites of OpenTodo, Family, Read and Wall. No cookies, and never what a visitor types or copies. The privacy page says
// all of it: change both together. A page works the same without this file.
(() => {
  'use strict';
  const send = (name, data) => window.umami?.track?.(name, data);
  const demos = { 'demo.open-todo.app': 'opentodo', 'demo-family.open-todo.app': 'family', 'demo-read.open-todo.app': 'read', 'demo-wall.open-todo.app': 'wall' };
  const sites = { 'open-todo.app': 'opentodo', 'family.open-todo.app': 'family', 'read.open-todo.app': 'read', 'wall.open-todo.app': 'wall' };
  document.addEventListener('click', (e) => {
    const a = e.target instanceof Element && e.target.closest('a[href]');
    if (!a) return;
    const { host, pathname } = new URL(a.href, location.href);
    if (host === location.host) return;
    if (demos[host]) send('cta-demo', { app: demos[host] });
    else if (sites[host]) send('app-switch', { to: sites[host] });
    else if (host === 'github.com') send('cta-github', { path: pathname.slice(0, 120) });
    else if (host === 'buymeacoffee.com') send('cta-coffee', {});
  }, { capture: true });
  // The install commands are copied by hand: only that it happened, on which page.
  document.addEventListener('copy', () => {
    const node = getSelection()?.anchorNode;
    const el = node instanceof Element ? node : node?.parentElement;
    if (el?.closest('pre')) send('install-copy', {});
  });
})();
