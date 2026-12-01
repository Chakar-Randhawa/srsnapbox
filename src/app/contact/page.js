import { site } from '@/config/site';
import PageHeader from '@/components/PageHeader';
import Link from 'next/link';

export const metadata = { title: 'Contact', description: `How to reach ${site.name} with questions, bug reports, feedback and privacy requests, and what to include so we can help quickly.`, alternates: { canonical: '/contact/' } };

export default function Contact() {
  return (
    <>
      <PageHeader sub="Questions, bug reports, ideas and privacy requests are all welcome.">Contact</PageHeader>
      <div className="wrap py-12"><article className="article max-w-[44rem]">
        <p>Write to us at <a className="text-brand underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>. We read every message.</p>
        <h2>Reporting a problem with a tool</h2>
        <p>The fastest way to get a problem fixed is to tell us four things: which tool you used, which browser and device you have, roughly how large the file was and what you expected to happen. A short description of what actually happened, or the text of any error message, helps a lot.</p>
        <p>Please do not email documents that contain sensitive information. We do not need your file to find most problems, and a description or a similar test file is usually enough. Fixes are listed in the <Link href="/changelog/" className="text-brand underline">changelog</Link>.</p>
        <h2>Suggesting a tool or a change</h2>
        <p>If there is a job you would like to do in your browser, tell us what you are trying to achieve and what you use today. Real examples are much more useful than a name. We add tools in small batches and test each one carefully before it is published, so a suggestion may take some time.</p>
        <h2>Privacy and data requests</h2>
        <p>The tools process your files on your device and we do not receive them. If you have a question about how this site handles data, or you want to ask about something described in our <Link href="/privacy-policy/" className="text-brand underline">privacy policy</Link>, write to the same address and say what you need.</p>
        <h2>Accessibility</h2>
        <p>If something on the site is hard to use with a keyboard, a screen reader or other assistive technology, please tell us which page and what happened. Accessibility problems are treated as bugs.</p>
        <h2>Press and partnerships</h2>
        <p>For anything else, such as press questions or a request to link to a tool, use the same address and put the topic in the subject line.</p>
      </article></div>
    </>
  );
}
