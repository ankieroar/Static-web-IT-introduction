const paths = {
  quiz: '<rect x="4" y="5" width="16" height="17" rx="3"/><rect x="9" y="2" width="6" height="5" rx="1" fill="white"/><path d="m8 14 3 3 5-6"/>',
  book: '<path d="M12 6q-4-3-10-2v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/>',
  bookmark: '<path d="M6 21V5q0-2 2-2h8q2 0 2 2v16l-6-4Z"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  layers: '<path d="m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12q2 0 2-2V8l-6-6v6h6M8 12h8m-8 4h6"/>',
  external: '<path d="M6 18 18 6M6 6h12v12"/>',
  pen: '<path d="m4 15-1 6 6-1L21 8q2-2-1-4t-4-1ZM14 5l5 5"/>',
  eye: '<path d="M2 12Q12-5 22 12 12 29 2 12Z"/><circle cx="12" cy="12" r="3.2"/>',
  left: '<path d="M20 12H4m7 7-7-7 7-7"/>',
  right: '<path d="M4 12h16m-7 7 7-7-7-7"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  reset: '<path d="M3 11a9 9 0 1 1 1 6M3 4v7h7"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  flag: '<path d="M5 22V4q3-3 8-1t7 0v11q-3 2-8 0t-7 1"/>',
  bulb: '<path d="M9 17c0-3-4-3-4-8a7 7 0 1 1 14 0c0 5-4 5-4 8zM10 21h4"/>',
  keyboard: '<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15h8"/>'
};

function icon(name, size = 19) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"
    fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}
