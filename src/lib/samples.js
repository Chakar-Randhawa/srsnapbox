// Small sample files so people can try a tool without having a file at hand. Created in the browser.
export async function samplePdf() {
  const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib');
  const d = await PDFDocument.create();
  d.setTitle('Sample document'); d.setAuthor('Sample Author');
  const font = await d.embedFont(StandardFonts.Helvetica), bold = await d.embedFont(StandardFonts.HelveticaBold);
  for (let i = 1; i <= 3; i++) {
    const p = d.addPage([595, 842]);
    p.drawRectangle({ x: 0, y: 770, width: 595, height: 72, color: rgb(0.17, 0.29, 1) });
    p.drawText(`Sample document, page ${i}`, { x: 48, y: 797, size: 22, font: bold, color: rgb(1, 1, 1) });
    p.drawText('This is a sample file created in your browser so you can try the tool.', { x: 48, y: 720, size: 12, font });
    p.drawText('Questions? Write to jane.doe@example.com or call +1 555 123 4567.', { x: 48, y: 696, size: 12, font });
    for (let l = 0; l < 14; l++) p.drawText('Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.', { x: 48, y: 650 - l * 20, size: 11, font, color: rgb(0.3, 0.33, 0.4) });
  }
  return new File([await d.save()], 'sample-document.pdf', { type: 'application/pdf' });
}

export async function sampleImage() {
  const c = document.createElement('canvas'); c.width = 1200; c.height = 800;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 1200, 800); g.addColorStop(0, '#2D4BFF'); g.addColorStop(0.55, '#7C5CFF'); g.addColorStop(1, '#FF7A59');
  x.fillStyle = g; x.fillRect(0, 0, 1200, 800);
  x.fillStyle = '#FFC83D'; x.beginPath(); x.arc(930, 220, 120, 0, Math.PI * 2); x.fill();
  x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.moveTo(0, 800); x.lineTo(420, 430); x.lineTo(760, 800); x.fill();
  x.fillStyle = 'rgba(11,18,32,.35)'; x.beginPath(); x.moveTo(380, 800); x.lineTo(800, 380); x.lineTo(1200, 800); x.fill();
  x.fillStyle = '#fff'; x.font = 'bold 72px system-ui, sans-serif'; x.fillText('Sample photo', 70, 140);
  x.font = '30px system-ui, sans-serif'; x.fillText('Created in your browser', 74, 190);
  const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.92));
  return new File([blob], 'sample-photo.jpg', { type: 'image/jpeg' });
}
