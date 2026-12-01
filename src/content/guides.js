import compress from './guides/compress-pdf-under-200kb';
import merge from './guides/merge-pdf-files-privately';
import redact from './guides/redact-pdf-properly';
import exif from './guides/remove-exif-location-from-photos';
import json from './guides/json-errors-explained';
import password from './guides/strong-password-length-and-entropy';

export const guides = [json, compress, redact, exif, password, merge].sort((a, b) => b.date.localeCompare(a.date));
export const getGuide = (slug) => guides.find((g) => g.slug === slug);
export const guideWords = (g) => g.sections.reduce((n, s) => n + s.p.reduce((m, p) => m + (typeof p === 'string' ? p.trim().split(/\s+/).length : 0), 0), 0);
