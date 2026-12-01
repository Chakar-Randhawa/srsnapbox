export default {
  slug: 'exif-viewer-remover', icon: 'exif', title: 'EXIF Viewer and Remover',
  short: 'See the camera details and GPS location hidden in a photo, then save a clean copy without them.',
  description: 'View photo EXIF data including camera, date and GPS location, and remove it. Private, free and in your browser. No upload.',
  keywords: ['exif viewer', 'remove exif data', 'photo metadata remover', 'remove gps from photo', 'image metadata'],
  sections: [
    { h: `What is hidden inside your photos`, p: [
      `Almost every photo from a phone or camera carries a block of extra information called EXIF data. It records the camera make and model, the lens, the exposure settings, the date and time the picture was taken and the software that processed it. Photos from phones usually also record the GPS coordinates of where you were standing, often accurate to a few metres.`,
      `That is convenient for organising a photo library and worrying when you share a picture of your home, your child at school or an item for sale from your garage. Anyone who receives the original file can read the same details.` ] },
    { h: `Reading the data`, p: [
      `Choose a JPEG photo and the tool lists what it can find: camera, lens, date taken, exposure, aperture, ISO, focal length, software and orientation. If the photo has a location, a clear warning shows the coordinates, and you can open that spot on OpenStreetMap with a link. The map opens only when you click, so no location is sent anywhere unless you choose to look.`,
      `The reader handles JPEG files, which is where cameras store this data. PNG and WebP images rarely carry camera details, and the tool says so instead of guessing.` ] },
    { h: `Removing it`, p: [
      `Press Create clean copy and the photo is redrawn and saved again. A redrawn picture contains only pixels, so everything stored alongside them, including location, camera details, thumbnails and comments, is left out. The orientation is applied so the picture still faces the right way.`,
      `For JPEG files the picture is encoded once more at high quality, which is visually identical for photographs but is technically a recompression. Keep your original if you need it untouched.` ] },
    { h: `When to clean a photo`, p: [
      `Clean pictures you send as files rather than as posts: attachments in email, uploads to classified ads, files sent to people you do not know and photos shared for a news or support report. Many social networks and messaging apps strip location data when you post through their app, but not all do, and sending an original file through email or a file-sharing link usually keeps everything.`,
      `Check a sample before relying on any habit. Open a photo you are about to share here and look at what it reveals.` ] },
    { h: `What else can identify a photo`, p: [
      `Removing metadata does not remove identifying content. A street sign, a house number, a reflection in a window or a distinctive view can still show where a photo was taken. Faces and licence plates remain visible. Use the Blur and Pixelate tool to hide parts of the picture itself.`,
      `The file name can also carry a date or a person's name. Rename a file before sharing it if that matters.` ] },
    { h: `Common problems and fixes`, p: [
      `The tool finds no data in a JPEG: the photo may already have been cleaned by an app, a screenshot or an earlier export.`,
      `The date looks different from what you expect: the date reflects when the camera recorded it, in the camera's clock, which can be wrong or set to another time zone.`,
      `The clean copy has a different file size: it was re-encoded, which changes the size, usually slightly.` ] },
  ],
  faq: [
    { q: `Does the tool upload my photo?`, a: `No. The photo is read and cleaned in your browser. The only network request is a map link you may choose to click.` },
    { q: `Can it edit EXIF fields instead of removing them?`, a: `No. This tool shows and removes. It does not rewrite individual fields.` },
    { q: `Does it remove the location from screenshots?`, a: `Screenshots normally contain no location. The tool will tell you if none is found.` },
    { q: `Will the picture look different?`, a: `No visible difference. For JPEG the file is saved again at high quality.` },
    { q: `Does it work on RAW files?`, a: `No. It supports images your browser can open, such as JPG, PNG and WebP.` },
  ],
};
