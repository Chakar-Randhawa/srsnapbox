import { site } from '@/config/site';
import PageHeader from '@/components/PageHeader';
export const metadata = { title: 'Terms of Service', description: `The terms for using ${site.name}: what you may do with the tools, no warranty, limits of liability and acceptable use.`, alternates: { canonical: '/terms-of-service/' } };
export default function Terms() {
  return (
    <>
      <PageHeader>Terms of Service</PageHeader>
      <div className="wrap py-12"><article className="article max-w-[44rem]">
      <h2>Using the tools</h2>
      <p>You may use {site.name} for personal and commercial purposes at no charge. You are responsible for having the right to process the files you choose and for how you use the results.</p>
      <h2>No warranty</h2>
      <p>The tools are provided as they are. We work to make them reliable, but we cannot promise that every file will process correctly or that the results will suit a particular purpose. Keep your original files, and check results before relying on them, especially for redaction, signing and other sensitive work. Image signatures are not certified digital signatures.</p>
      <h2>Limitation of liability</h2>
      <p>To the extent the law allows, {site.name} is not liable for losses arising from use of the tools or from errors in their output.</p>
      <h2>Acceptable use</h2>
      <p>Do not use the site to break the law, to infringe others&apos; rights or to disrupt the service.</p>
      <h2>Changes</h2>
      <p>We may update these terms. Continued use after an update means you accept the new terms.</p>
    </article></div>
    </>
  );
}
