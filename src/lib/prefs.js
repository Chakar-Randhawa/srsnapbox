const R = 'snap:recent', F = 'snap:favs';
const read = (k) => { try { const v = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} window.dispatchEvent(new Event('snap:prefs')); };
export const getRecent = () => read(R);
export const pushRecent = (href) => write(R, [href, ...read(R).filter((h) => h !== href)].slice(0, 8));
export const getFavs = () => read(F);
export const toggleFav = (href) => { const f = read(F); write(F, f.includes(href) ? f.filter((h) => h !== href) : [href, ...f]); };
