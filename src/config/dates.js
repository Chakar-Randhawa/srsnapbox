// The date the tool pages and guides were last reviewed and changed. Update it when you change their content.
export const CONTENT_UPDATED = '2026-11-22';
export const formatDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
