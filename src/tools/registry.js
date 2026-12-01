import mergeMeta from './pdf/merge/meta';
import mergeMore from './pdf/merge/more';
import splitMeta from './pdf/split/meta';
import splitMore from './pdf/split/more';
import organizeMeta from './pdf/organize/meta';
import organizeMore from './pdf/organize/more';
import pdfToImageMeta from './pdf/pdf-to-image/meta';
import pdfToImageMore from './pdf/pdf-to-image/more';
import imageToPdfMeta from './pdf/image-to-pdf/meta';
import imageToPdfMore from './pdf/image-to-pdf/more';
import compressMeta from './pdf/compress/meta';
import compressMore from './pdf/compress/more';
import signMeta from './pdf/sign/meta';
import signMore from './pdf/sign/more';
import stampMeta from './pdf/stamp/meta';
import stampMore from './pdf/stamp/more';
import metadataMeta from './pdf/metadata/meta';
import metadataMore from './pdf/metadata/more';
import redactMeta from './pdf/redact/meta';
import redactMore from './pdf/redact/more';
import imageCompressorMeta from './image/image-compressor/meta';
import imageCompressorMore from './image/image-compressor/more';
import imageResizerMeta from './image/image-resizer/meta';
import imageResizerMore from './image/image-resizer/more';
import imageCropperMeta from './image/image-cropper/meta';
import imageCropperMore from './image/image-cropper/more';
import imageConverterMeta from './image/image-converter/meta';
import imageConverterMore from './image/image-converter/more';
import exifToolMeta from './image/exif-viewer-remover/meta';
import exifToolMore from './image/exif-viewer-remover/more';
import paletteMeta from './image/color-palette-extractor/meta';
import paletteMore from './image/color-palette-extractor/more';
import qrMeta from './image/qr-code-generator/meta';
import qrMore from './image/qr-code-generator/more';
import faviconMeta from './image/favicon-generator/meta';
import faviconMore from './image/favicon-generator/more';
import blurMeta from './image/blur-pixelate-image/meta';
import blurMore from './image/blur-pixelate-image/more';
import editorMeta from './image/photo-editor/meta';
import editorMore from './image/photo-editor/more';
import jsonFormatterMeta from './dev/json-formatter/meta';
import jsonFormatterMore from './dev/json-formatter/more';
import base64ToolMeta from './dev/base64-tool/meta';
import base64ToolMore from './dev/base64-tool/more';
import passwordGenMeta from './dev/password-generator/meta';
import passwordGenMore from './dev/password-generator/more';
import hashGenMeta from './dev/hash-generator/meta';
import hashGenMore from './dev/hash-generator/more';
import jwtDecoderMeta from './dev/jwt-decoder/meta';
import jwtDecoderMore from './dev/jwt-decoder/more';
import regexTesterMeta from './dev/regex-tester/meta';
import regexTesterMore from './dev/regex-tester/more';
import textDiffMeta from './dev/text-diff/meta';
import textDiffMore from './dev/text-diff/more';
import wordCounterMeta from './dev/word-counter/meta';
import wordCounterMore from './dev/word-counter/more';
import caseConverterMeta from './dev/case-converter/meta';
import caseConverterMore from './dev/case-converter/more';
import timestampToolMeta from './dev/timestamp-converter/meta';
import timestampToolMore from './dev/timestamp-converter/more';

export const categories = {
  'pdf-tools': { intro: 'PDF is the format people use when a document has to look the same everywhere, which is also why it can be awkward to change. These tools cover the jobs people do most: joining files, pulling out pages, shrinking a file to fit an upload limit, signing, covering sensitive details and cleaning hidden data. Everything runs in your browser. Files are opened on your device, changed there and saved back as a download, so contracts, ID copies and bank statements do not have to be sent to a stranger server. Each tool page explains what the tool can and cannot do, so you know what to expect before you start.', title: 'PDF tools', blurb: 'Merge, split, compress, sign, redact and clean PDFs.', description: 'Merge, split, compress, sign, redact and clean PDFs, privately in your browser.' },
  'dev-tools': { intro: 'Small jobs come up all the time when you write software or text: formatting a JSON response, decoding a token, checking a hash, testing a pattern, comparing two versions or converting a timestamp. These tools do those jobs instantly in your browser, without an account and without sending your data anywhere, which matters when the text contains keys, tokens or customer details. They are meant for quick checks and for learning how formats work. For production secrets, prefer tools that run inside your own systems.', title: 'Developer and text tools', blurb: 'Format JSON, decode JWTs, hash files, test regex and tidy text.', description: 'Format JSON, test regular expressions, decode JWTs, generate hashes and passwords, compare text and convert timestamps, all in your browser.' },
  'image-tools': { intro: 'Photos and graphics are usually too big, the wrong shape or the wrong format for where you need them. These tools resize, crop, compress and convert images, remove the location hidden inside photos, hide faces and number plates, and create QR codes and favicons. They use your own browser to do the work, so pictures of people, documents and private places stay on your device. For the best results, start from the original image and not from a copy that was already compressed, and keep the original after you finish.', title: 'Image tools', blurb: 'Compress, resize, crop and convert images. Make QR codes and favicons.', description: 'Compress, resize, crop, convert and clean images, and make QR codes and favicons, all in your browser.' },
};

const withMore = (meta, more) => ({ ...meta, sections: [...meta.sections, ...more.sections], faq: [...meta.faq, ...more.faq] });

const pdf = [
  withMore(mergeMeta, mergeMore), withMore(splitMeta, splitMore), withMore(organizeMeta, organizeMore),
  withMore(compressMeta, compressMore), withMore(pdfToImageMeta, pdfToImageMore), withMore(imageToPdfMeta, imageToPdfMore),
  withMore(signMeta, signMore), withMore(stampMeta, stampMore), withMore(redactMeta, redactMore), withMore(metadataMeta, metadataMore),
].map((t) => ({ ...t, category: 'pdf-tools' }));

const image = [
  withMore(imageCompressorMeta, imageCompressorMore),
  withMore(imageResizerMeta, imageResizerMore),
  withMore(imageCropperMeta, imageCropperMore),
  withMore(imageConverterMeta, imageConverterMore),
  withMore(exifToolMeta, exifToolMore),
  withMore(paletteMeta, paletteMore),
  withMore(qrMeta, qrMore),
  withMore(faviconMeta, faviconMore),
  withMore(blurMeta, blurMore),
  withMore(editorMeta, editorMore)
].map((t) => ({ ...t, category: 'image-tools' }));

const dev = [
  withMore(jsonFormatterMeta, jsonFormatterMore),
  withMore(base64ToolMeta, base64ToolMore),
  withMore(passwordGenMeta, passwordGenMore),
  withMore(hashGenMeta, hashGenMore),
  withMore(jwtDecoderMeta, jwtDecoderMore),
  withMore(regexTesterMeta, regexTesterMore),
  withMore(textDiffMeta, textDiffMore),
  withMore(wordCounterMeta, wordCounterMore),
  withMore(caseConverterMeta, caseConverterMore),
  withMore(timestampToolMeta, timestampToolMore)
].map((t) => ({ ...t, category: 'dev-tools' }));

import { steps } from './steps';
import { related } from './related';
import { CONTENT_UPDATED } from '@/config/dates';

export const tools = [...pdf, ...image, ...dev].map((t) => ({ ...t, href: `/${t.category}/${t.slug}/`, steps: steps[`${t.category}/${t.slug}`] || [], updated: t.updated || CONTENT_UPDATED }));
export const relatedTo = (tool) => (related[tool.slug] || []).map((slug) => tools.find((x) => x.slug === slug)).filter(Boolean);
export const toolsIn = (category) => tools.filter((t) => t.category === category);
export const getTool = (category, slug) => tools.find((t) => t.category === category && t.slug === slug);

/** Small version of a tool, safe to send to client components (no long article text). */
export const lite = (t) => ({ slug: t.slug, title: t.title, short: t.short, href: t.href, icon: t.icon, category: t.category, keywords: t.keywords });
export const liteTools = tools.map(lite);
export const nav = Object.entries(categories).map(([key, c]) => ({ key, title: c.title, blurb: c.blurb, description: c.description, tools: toolsIn(key).map(lite) }));
