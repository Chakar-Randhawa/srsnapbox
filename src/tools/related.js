// Hand-picked "often used together" tools, by slug.
export const related = {
  merge: ['split', 'organize', 'compress'], split: ['merge', 'organize', 'pdf-to-image'], organize: ['merge', 'split', 'stamp'],
  compress: ['merge', 'image-compressor', 'pdf-to-image'], 'pdf-to-image': ['image-to-pdf', 'image-compressor', 'compress'], 'image-to-pdf': ['compress', 'merge', 'image-resizer'],
  sign: ['stamp', 'metadata', 'compress'], stamp: ['sign', 'merge', 'organize'], redact: ['metadata', 'sign', 'compress'], metadata: ['redact', 'exif-viewer-remover', 'compress'],
  'image-compressor': ['image-resizer', 'image-converter', 'compress'], 'image-resizer': ['image-compressor', 'image-cropper', 'favicon-generator'], 'image-cropper': ['image-resizer', 'photo-editor', 'image-compressor'],
  'image-converter': ['image-compressor', 'image-to-pdf', 'photo-editor'], 'exif-viewer-remover': ['blur-pixelate-image', 'image-compressor', 'metadata'], 'color-palette-extractor': ['photo-editor', 'favicon-generator', 'image-cropper'],
  'qr-code-generator': ['favicon-generator', 'image-resizer', 'base64-tool'], 'favicon-generator': ['image-resizer', 'qr-code-generator', 'image-converter'], 'blur-pixelate-image': ['exif-viewer-remover', 'redact', 'image-cropper'],
  'photo-editor': ['image-cropper', 'image-compressor', 'color-palette-extractor'],
  'json-formatter': ['text-diff', 'base64-tool', 'jwt-decoder'], 'base64-tool': ['json-formatter', 'hash-generator', 'jwt-decoder'], 'password-generator': ['hash-generator', 'base64-tool', 'case-converter'],
  'hash-generator': ['base64-tool', 'password-generator', 'jwt-decoder'], 'jwt-decoder': ['base64-tool', 'json-formatter', 'timestamp-converter'], 'regex-tester': ['text-diff', 'case-converter', 'json-formatter'],
  'text-diff': ['json-formatter', 'word-counter', 'regex-tester'], 'word-counter': ['case-converter', 'text-diff', 'regex-tester'], 'case-converter': ['word-counter', 'regex-tester', 'text-diff'], 'timestamp-converter': ['jwt-decoder', 'json-formatter', 'regex-tester'],
};
