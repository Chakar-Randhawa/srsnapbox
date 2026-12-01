export default {
  slug: 'remove-exif-location-from-photos', title: 'How to remove location data from photos before you share them', readMinutes: 5,
  description: 'Photos from phones can carry the exact place where they were taken. Learn what EXIF data is, who can see it and how to remove it.',
  date: '2026-11-22', tools: ['exif-viewer-remover', 'blur-pixelate-image', 'image-compressor', 'image-resizer'],
  sections: [
    { h: `What is hidden in a photo`, p: [
      `Almost every photo from a phone or digital camera contains a block of extra information called EXIF data. It records the camera model, the lens, the exposure settings and the date and time. If location services were on, it also records the GPS coordinates of the place where you stood, often accurate to a few metres.`,
      `You never see this when you look at the picture. But the file carries it, and anyone who receives the original file can read it with a free tool.` ] },
    { h: `Who could see it`, p: [
      `It matters when you share the original file: attaching a photo to an email, uploading it to a classified ad, sending it through a messaging app that sends files as documents, or giving it to someone through a file link. A photo of an item for sale taken in your living room can reveal your home address. A photo of a child at school can show where the school is.`,
      `Many social networks and messaging apps remove location data from pictures when you post them in the normal way, but not all of them do, and their behaviour changes over time. You cannot rely on that. The safest habit is to remove the data yourself before you share a file.` ] },
    { h: `See what your photo reveals`, p: [
      `Open the EXIF Viewer and Remover and choose a JPEG photo. The tool lists the camera, lens, date, exposure details and software it can read. If there is a GPS location, a clear warning shows the coordinates and gives a link that opens the place on a map. The link opens only if you click it, so the location is not sent anywhere unless you choose to look.`,
      `Try it with a photo you shared in the past, and you may be surprised by how precise the location is.` ] },
    { h: `Remove it`, p: [
      `Press Create clean copy. The tool redraws the photo and saves it again. A redrawn picture holds only pixels, so everything stored next to them is left behind: location, camera details, embedded thumbnails and comments. The photo is turned the right way up first, so it does not appear sideways. For JPEG files, the picture is saved once more at high quality, which cannot be seen with the eye, but if you need the exact original file, keep it.`,
      `You get the same effect with the Image Compressor, the Image Resizer and the Image Format Converter, because they also redraw the picture. Using one of them to reduce size for an upload cleans the photo at the same time.` ] },
    { h: `Stop recording the location in the first place`, p: [
      `In the settings of your camera app or your phone, you can turn off location tags for photos. That prevents the problem for future pictures. Keep in mind that having location tags is useful for you, for example to sort pictures by place, so you may prefer to leave it on and clean files before sharing.`,
      `Screenshots normally contain no location. Pictures downloaded from websites usually have the data removed, while pictures sent to you directly by another person often still contain it.` ] },
    { h: `Other things that give away where a photo was taken`, p: [
      `Removing metadata does not remove what is visible. Street signs, house numbers, number plates, a distinctive view or a reflection in a window can all show a location, and faces remain visible. The Blur and Pixelate tool lets you hide parts of a picture, and a solid box is the safest choice for sensitive details.`,
      `The file name can also contain a date, a place or a name. Rename the file before you share it if that matters to you.` ] },
  ],
  faq: [
    { q: `Do screenshots contain GPS location?`, a: `Normally no. Screenshots do not record where you were. The EXIF Viewer will tell you if a file has no location.` },
    { q: `Does removing EXIF reduce picture quality?`, a: `Not visibly. For JPEG files the photo is saved again at high quality. The pixels you see stay the same for practical purposes.` },
  ],
};
