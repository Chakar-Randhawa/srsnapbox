import { site } from '@/config/site';
import PageHeader from '@/components/PageHeader';
export const metadata = { title: 'Privacy Policy', description: `How ${site.name} handles your files, data, cookies and advertising.`, alternates: { canonical: '/privacy-policy/' } };
export default function Privacy() {
  return (
    <>
      <PageHeader>Privacy Policy</PageHeader>
      <div className="wrap py-12"><article className="article max-w-[44rem]">
      <p className="!font-sans text-sm text-muted">Last updated: {new Date().toISOString().slice(0, 10)}</p>
      <h2>Your files</h2>
      <p>The tools on {site.name} process files inside your web browser. Files you select are read from your device and are not uploaded to our servers. We cannot see them and do not store them. When you close or reload the page, the data in the tool is discarded.</p>
      <h2>Information we collect</h2>
      <p>We do not ask you to create an account and we do not collect names, email addresses or documents through the tools. Our hosting provider may keep standard technical server logs, such as IP address, browser type and the pages requested, for security and operation of the service.</p>
      <h2>Advertising and cookies</h2>
      <p>This site may show ads served by Google AdSense. Google and its partners may use cookies and similar technologies to show ads based on your visits to this and other websites. You can manage personalised advertising in your Google Ads Settings at adssettings.google.com, and you can learn more about how Google uses information from sites that use its services at policies.google.com/technologies/partner-sites.</p>
      <p>Where the law requires it, for example in the European Economic Area, the United Kingdom and some US states, we ask for your choice before personalised ads are shown. Third-party vendors may also place their own cookies, and we do not control those.</p>
      <h2>Your rights</h2>
      <p>Depending on where you live, you may have rights over personal data, such as access, correction and deletion. Since we do not hold an account or personal profile for you, there is usually nothing to retrieve, but you can contact us at {site.contactEmail} with any request.</p>
      <h2>Children</h2>
      <p>The site is not directed to children under 13 and we do not knowingly collect their personal information.</p>
      <h2>Changes</h2>
      <p>If this policy changes, the date above will change with it.</p>
    </article></div>
    </>
  );
}
