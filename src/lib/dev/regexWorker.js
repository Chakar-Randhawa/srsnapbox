import { matchAll } from './pure';

/** Runs a regular expression in a Web Worker and gives up after a time limit, so a runaway pattern cannot freeze the page. */
export function runRegex(args, timeoutMs = 1500) {
  return new Promise((resolve) => {
    let worker, url;
    const done = (r) => { clearTimeout(timer); try { worker?.terminate(); if (url) URL.revokeObjectURL(url); } catch {} resolve(r); };
    const timer = setTimeout(() => done({ timedOut: true }), timeoutMs);
    try {
      const src = `self.onmessage=function(e){var a=e.data;postMessage((${matchAll.toString()})(a.pattern,a.flags,a.text,a.max,a.replacement));};`;
      url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
      worker = new Worker(url);
      worker.onmessage = (e) => done(e.data);
      worker.onerror = () => done({ error: 'The pattern could not be run.', matches: [], truncated: false, replaced: null });
      worker.postMessage(args);
    } catch {
      clearTimeout(timer);
      resolve(matchAll(args.pattern, args.flags, args.text, args.max, args.replacement)); // very old browsers: run directly
    }
  });
}
