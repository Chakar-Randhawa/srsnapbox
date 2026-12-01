export default {
  sections: [
    { h: `Privacy and safety scenarios`, p: [
      `People are most often caught out by location data in photos used for online selling, rental listings, dating profiles and community groups. A picture of an item taken at home can reveal an address when the original file is shared. Parents sharing photos of children with schools, clubs or relatives may unintentionally include the location of the family home.`,
      `Journalists, activists and people in sensitive situations have even stronger reasons to check, since a precise location can put them at risk. A habit of inspecting a photo before sending it is worth forming.` ] },
    { h: `Reading the details the way a photographer does`, p: [
      `For photographers the same information is a learning tool. The exposure line, aperture and ISO tell you how a picture was made. Comparing a sharp shot with a blurry one often explains the difference: a shutter speed of 1/30 second hand-held is a common cause of blur. Lens and focal length show what you used for a given look.`,
      `Reading the information also helps when you want to sort pictures by the date they were taken, not by the date the file was copied.` ] },
    { h: `What counts as personal data in a photo`, p: [
      `Beyond location, a file can carry the serial number of a camera, the name of the owner if it was set in the camera, the editing software and thumbnails of the original picture. Some of this can link photos back to a single device. The tool shows the fields it can read, and creating a clean copy removes them together with everything else stored outside the pixels.`,
      `A clean copy is also a useful starting point when you publish photos publicly and want only the image to be shared.` ] },
    { h: `Working with many photos`, p: [
      `This tool handles one photo at a time so you can read and consider the information. For a large batch of images whose metadata you simply want gone, the Image Compressor, Resizer and Converter all redraw pictures and leave metadata out, so passing a batch through any of them also produces clean copies.`,
      `Always do a spot check by loading one of the results back into this tool to confirm that no location remains.` ] },
  ],
  faq: [
    { q: `Can I check whether a photo I downloaded has a location?`, a: `Yes. Open it here. Photos from websites usually have the data removed, while photos sent directly by a person often still have it.` },
    { q: `Does it show who took the photo?`, a: `Only if the camera or software recorded an owner or software name in the fields that the tool reads.` },
  ],
};
