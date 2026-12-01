import { site } from '@/config/site';
import PageHeader from '@/components/PageHeader';
export const metadata = { title: 'About', description: `What ${site.name} is, how it works and why it keeps your files on your device.`, alternates: { canonical: '/about/' } };
export default function About() {
  return (
    <>
      <PageHeader>About {site.name}</PageHeader>
      <div className="wrap py-12"><article className="article max-w-[44rem]">
      <p>{site.name} is a collection of free tools for everyday file work, covering PDFs and images. It exists because too many online PDF tools ask you to upload a contract, an ID or a bank statement to someone else&apos;s server just to merge two files.</p>
      {site.ownerName && (<><h2>Who is behind it</h2><p>{site.name} is built and maintained by {site.ownerName}. You can reach the team from the <a className="text-brand underline" href="/contact/">contact page</a>.</p></>)}
      <h2>How it works</h2>
      <p>Each tool runs in your browser using open-source libraries: pdf-lib to build and edit PDF files, pdf.js to draw pages and your browser\'s own image engine for photos. When you choose a file, your browser reads it from your device, the tool changes it in memory and the result is offered back as a download. We do not receive your files, and the site has no accounts or database.</p>
      <h2>How we write the tools</h2>
      <p>Every tool is built for one job and tested against that job, including the unglamorous cases such as password-protected files, rotated scans and ranges typed wrongly. When a tool has a real trade-off, such as image compression making text unselectable, the page says so before you use it.</p>
      <h2>How the site is paid for</h2>
      <p>The tools are free. Hosting is inexpensive because there are no servers processing your files, and the site is supported by advertising. Ads never change what a tool does with your file.</p>
      <h2>Tell us what is wrong</h2>
      <p>If a tool fails on your file or a page is unclear, please write to us from the contact page. A description of what you expected and what happened is the most useful thing you can send.</p>
    </article></div>
    </>
  );
}
