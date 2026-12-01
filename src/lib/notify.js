export const toast = (text, kind = 'info') => {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('snap:toast', { detail: { text, kind } }));
};
export const announceDownload = (blob, name) => {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('snap:download', { detail: { blob, name } }));
};
