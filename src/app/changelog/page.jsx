import PageHeader from '@/components/PageHeader';
import { formatDate } from '@/config/dates';

export const metadata = { title: 'Changelog', description: 'What is new on SRSnapBox: new tools, features and fixes, with dates.', alternates: { canonical: '/changelog/' } };

const entries = [
  { date: '2026-11-22', title: 'Developer and text tools, dark mode and guides', items: [
    'Ten new developer and text tools: JSON Formatter, Base64, Password Generator, Hash Generator, JWT Decoder, Regex Tester, Text Diff, Word Counter, Case Converter and Timestamp Converter.',
    'Dark mode, with a switch in the header. Light stays the default.',
    'Try a sample file, paste with Ctrl+V, and drop files anywhere on the page. Messages after each download, and a shortcut to continue with the file in another tool.',
    'Favourites and recently used tools, and settings that are remembered on your device only.',
    'A cancel button for long jobs, and a before and after slider in the image tools.',
    'Redact PDF can find emails, phone numbers and words automatically. Compress PDF accepts a target size. The watermark tool accepts a logo.',
    'Six guides, a page that explains how we test, and a feed for the guides.',
  ] },
  { date: '2026-11-01', title: 'First release: PDF and image tools', items: ['Ten PDF tools: merge, split, organize, compress, PDF to image, image to PDF, sign, watermark and page numbers, redact and metadata cleaner.', 'Ten image tools: compressor, resizer, cropper, format converter, EXIF viewer and remover, colour palette, QR code, favicon generator, blur and pixelate, and photo editor.'] },
];

export default function Changelog() {
  return (
    <>
      <PageHeader sub="New tools, features and fixes, newest first.">Changelog</PageHeader>
      <div className="wrap max-w-3xl py-12">
        <ol className="space-y-12">
          {entries.map((e) => (
            <li key={e.date}>
              <p className="text-sm font-semibold text-muted"><time dateTime={e.date}>{formatDate(e.date)}</time></p>
              <h2 className="mt-1 font-display text-2xl font-bold">{e.title}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/85">{e.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
