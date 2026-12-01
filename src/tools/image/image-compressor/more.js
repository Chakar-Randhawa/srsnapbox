export default {
  sections: [
    { h: `Compressing for the web`, p: [
      `Page speed depends heavily on images, which are usually the largest files on a page. Visitors on mobile connections feel every extra megabyte, and search engines take loading speed into account. A sensible routine is to resize each photo to the width it will actually be displayed at, then compress it at quality 70 to 80, then check one example on a phone.`,
      `A product page that loads twelve photos of 3 MB each asks for 36 MB. The same page with 150 KB images asks for under 2 MB and feels instant. That difference often decides whether a visitor stays.` ] },
    { h: `Photos versus graphics`, p: [
      `Photographs and graphics respond differently. Photos hide compression well because they are full of natural texture. Screenshots, charts and logos have flat colours and sharp edges, where lossy compression leaves visible smudges around lines and text. For those, keep PNG and reduce the dimensions rather than the quality, or use WebP at a high quality setting.`,
      `If a compressed screenshot looks fuzzy around text, that is the format, not the slider. Switch formats instead of pushing the quality higher.` ] },
    { h: `A workflow that keeps your originals safe`, p: [
      `Keep an untouched folder of originals and work only on copies. Name the compressed files clearly, which this tool does by adding -compressed to each name. Compressing a file that was already compressed repeats the quality loss each time, so always start from the original rather than from last month's export.`,
      `For an archive of family photos, a moderate setting around 85 with the original size preserved saves a lot of space and is visually almost identical for everyday viewing.` ] },
    { h: `Reading the size column`, p: [
      `Each row shows the original size, the new size and the percentage change, with a total when several files are processed. If the result is larger, the row says so. This honesty is deliberate: a tool that quietly hands back a bigger file wastes your time.`,
      `Sizes are measured in the real encoded files, so what you see is exactly what you download.` ] },
    { h: 'Squeezing an image under a size limit', p: [
      `Forms often demand a photo under a fixed size such as 100 KB or 200 KB. Type the limit in the target field and the tool finds the highest quality that fits, testing different settings automatically. If the picture is too large even at the lowest quality, it is also scaled down in small steps until it fits. The row tells you what quality and size were used, and says so plainly if the target could not be met.` ] },
  ],
  faq: [
    { q: `Why can compression sometimes make a file bigger?`, a: `If the original was already efficiently compressed, re-encoding it at a high quality can add data. Lower the quality or the size.` },
    { q: `Does it work on PNG files?`, a: `Yes, you can add PNG files. They are converted to JPG or WebP, with transparency filled in white for JPG.` },
    { q: `Can I set a maximum file size?`, a: `Yes. Enter a target in KB. Each image is compressed with the best quality that still fits, and reduced in size only if it has to be.` },
  ],
};
