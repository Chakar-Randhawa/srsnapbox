export default {
  sections: [
    { h: `Building a brand or website palette`, p: [
      `A good palette has a clear structure: one main colour, one or two supporting colours, a neutral for backgrounds and text, and an accent for buttons or highlights. Use the extracted colours as candidates and assign each a role. The largest swatch is often a good background or primary colour, while a small, saturated swatch is a natural accent.`,
      `Many designers follow the idea of a 60-30-10 split: about sixty percent of the layout in a dominant colour, thirty in a secondary and ten in an accent. The share figures shown on each swatch help you see how a picture is balanced.` ] },
    { h: `Accessibility and contrast`, p: [
      `Colours must be readable together. Text needs enough contrast against its background to be read by people with low vision or in bright light. The common guideline asks for a ratio of at least 4.5 to 1 for normal text and 3 to 1 for large text. Light grey on white fails the test, and dark navy on white passes with room to spare.`,
      `Never use colour alone to carry meaning. A red error and a green success should also differ in icon or wording, because many people cannot distinguish them.` ] },
    { h: `Colour in different media`, p: [
      `Screens mix light and show colours using red, green and blue values, which is what HEX and RGB codes describe. Print uses ink, and colours that look vivid on screen can look duller on paper. If your project will be printed, treat the extracted codes as a starting point and ask your printer to match a proof.`,
      `Colours also look different in different surroundings. A grey beside a warm orange appears cooler than the same grey beside blue. Test the palette in the real layout.` ] },
    { h: `Ideas for using the palette`, p: [
      `Create a slide template that matches a photograph from your company. Paint a room using a colour found in an artwork. Style a wedding or party around a single inspiring picture. Choose chart colours that match a brand logo. Generate variations by extracting from several photos of the same place and comparing results.`,
      `The CSS variables export gives developers a ready block to start from. Rename the variables to names that describe their role, such as primary, surface and accent, so the stylesheet is easy to maintain.` ] },
  ],
  faq: [
    { q: `Why do two similar pictures give different palettes?`, a: `Small differences in lighting and cropping change which colours dominate, so the groups of similar pixels shift.` },
    { q: `Can I extract from a screenshot of a website?`, a: `Yes. A screenshot works like any other image and shows you the colours used on the page.` },
  ],
};
