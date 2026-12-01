import PageHeader from '@/components/PageHeader';
import Link from 'next/link';

export const metadata = { title: 'How we test our tools', description: 'How SRSnapBox checks that its tools work, stay private and are accessible: real browsers, real files and open ways to verify our claims yourself.', alternates: { canonical: '/how-we-test/' } };

export default function HowWeTest() {
  return (
    <>
      <PageHeader sub="What we check, how we check it and where the limits are.">How we test our tools</PageHeader>
      <div className="wrap py-12"><article className="article max-w-[44rem]">
        <p>A tool that quietly gives a wrong result is worse than no tool. So before a tool is published, and every time we change it, it goes through several kinds of checks. This page explains them plainly, including what they do not cover.</p>
        <h2>1. The logic is tested against known answers</h2>
        <p>The code that does the real work, such as merging pages, placing a signature on a rotated page, finding the line of a JSON error or calculating a hash, is written so that it can be tested on its own. We test it against answers we can trust. The hash tool is checked against the published test values for MD5 and SHA, the token tool against the well-known example token from the JWT documentation, and the page placement code against a PDF reader that tells us where text really ended up on pages turned by 90, 180 and 270 degrees.</p>
        <h2>2. Every tool is used in a real browser with real files</h2>
        <p>Automated tests open each tool in a real browser, give it real PDFs and images, click the buttons a person would click, and then open the file that was downloaded to check it. A merged PDF must have the right number of pages. A redacted PDF must no longer contain the redacted text. A photo cleaned of its location must really have none left. This catches problems that code reading cannot, such as a button that does nothing.</p>
        <h2>3. We check the privacy claim</h2>
        <p>Our promise is that your files stay on your device. You can check this yourself in a minute: open the developer tools of your browser, choose the Network tab and use any tool. You will see the page load its own scripts and fonts, and you will not see your file being sent. Our automated tests do the same check for us: while a tool processes a file, we record every network request and fail the test if any request carries data or goes to another site.</p>
        <h2>4. We look at it on desktop and phone, in light and dark</h2>
        <p>Every page is opened at desktop and phone sizes. We check that nothing is cut off, that nothing scrolls sideways and that the page has one clear main heading. Screens are reviewed in light and in dark mode.</p>
        <h2>5. Accessibility</h2>
        <p>We run an automated accessibility audit on key pages in both colour modes and fix serious problems such as low contrast or missing labels. Automated audits find only part of the problems, so we also use keyboard navigation and visible focus, and we respect the setting that asks for less motion. If you use assistive technology and find a barrier, please tell us.</p>
        <h2>What these checks do not cover</h2>
        <p>Our automated browser tests run in one browser engine. Other browsers can behave differently, for example some cannot save WebP images, and the tools tell you when that happens. Unusual or damaged files can still fail, and password-protected PDFs are not supported. Results from tools that change a file, such as redaction and signing, should always be checked by you before you rely on them. Where a tool has a limit, its page says so.</p>
        <h2>Found a problem?</h2>
        <p>Tell us from the <Link href="/contact/" className="text-brand underline">contact page</Link>: the tool, your browser and device, and what you expected. We read every report, and fixes are listed in the <Link href="/changelog/" className="text-brand underline">changelog</Link>.</p>
      </article></div>
    </>
  );
}
