'use client';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import ErrorBoundary from './ErrorBoundary';

const loading = () => (
  <div className="rounded-2xl bg-accent-soft p-10 text-center" role="status" aria-label="Loading tool">
    <div className="skeleton mx-auto h-14 w-14 rounded-full" />
    <div className="skeleton mx-auto mt-5 h-12 w-56 rounded-2xl" />
    <div className="skeleton mx-auto mt-4 h-4 w-40" />
  </div>
);
const map = {
  'pdf-tools/merge': dynamic(() => import('@/tools/pdf/merge/Tool'), { ssr: false, loading }),
  'pdf-tools/split': dynamic(() => import('@/tools/pdf/split/Tool'), { ssr: false, loading }),
  'pdf-tools/organize': dynamic(() => import('@/tools/pdf/organize/Tool'), { ssr: false, loading }),
  'pdf-tools/pdf-to-image': dynamic(() => import('@/tools/pdf/pdf-to-image/Tool'), { ssr: false, loading }),
  'pdf-tools/image-to-pdf': dynamic(() => import('@/tools/pdf/image-to-pdf/Tool'), { ssr: false, loading }),
  'pdf-tools/compress': dynamic(() => import('@/tools/pdf/compress/Tool'), { ssr: false, loading }),
  'pdf-tools/sign': dynamic(() => import('@/tools/pdf/sign/Tool'), { ssr: false, loading }),
  'pdf-tools/stamp': dynamic(() => import('@/tools/pdf/stamp/Tool'), { ssr: false, loading }),
  'pdf-tools/metadata': dynamic(() => import('@/tools/pdf/metadata/Tool'), { ssr: false, loading }),
  'pdf-tools/redact': dynamic(() => import('@/tools/pdf/redact/Tool'), { ssr: false, loading }),
  'image-tools/image-compressor': dynamic(() => import('@/tools/image/image-compressor/Tool'), { ssr: false, loading }),
  'image-tools/image-resizer': dynamic(() => import('@/tools/image/image-resizer/Tool'), { ssr: false, loading }),
  'image-tools/image-cropper': dynamic(() => import('@/tools/image/image-cropper/Tool'), { ssr: false, loading }),
  'image-tools/image-converter': dynamic(() => import('@/tools/image/image-converter/Tool'), { ssr: false, loading }),
  'image-tools/exif-viewer-remover': dynamic(() => import('@/tools/image/exif-viewer-remover/Tool'), { ssr: false, loading }),
  'image-tools/color-palette-extractor': dynamic(() => import('@/tools/image/color-palette-extractor/Tool'), { ssr: false, loading }),
  'image-tools/qr-code-generator': dynamic(() => import('@/tools/image/qr-code-generator/Tool'), { ssr: false, loading }),
  'image-tools/favicon-generator': dynamic(() => import('@/tools/image/favicon-generator/Tool'), { ssr: false, loading }),
  'image-tools/blur-pixelate-image': dynamic(() => import('@/tools/image/blur-pixelate-image/Tool'), { ssr: false, loading }),
  'image-tools/photo-editor': dynamic(() => import('@/tools/image/photo-editor/Tool'), { ssr: false, loading }),
  'dev-tools/json-formatter': dynamic(() => import('@/tools/dev/json-formatter/Tool'), { ssr: false, loading }),
  'dev-tools/base64-tool': dynamic(() => import('@/tools/dev/base64-tool/Tool'), { ssr: false, loading }),
  'dev-tools/password-generator': dynamic(() => import('@/tools/dev/password-generator/Tool'), { ssr: false, loading }),
  'dev-tools/hash-generator': dynamic(() => import('@/tools/dev/hash-generator/Tool'), { ssr: false, loading }),
  'dev-tools/jwt-decoder': dynamic(() => import('@/tools/dev/jwt-decoder/Tool'), { ssr: false, loading }),
  'dev-tools/regex-tester': dynamic(() => import('@/tools/dev/regex-tester/Tool'), { ssr: false, loading }),
  'dev-tools/text-diff': dynamic(() => import('@/tools/dev/text-diff/Tool'), { ssr: false, loading }),
  'dev-tools/word-counter': dynamic(() => import('@/tools/dev/word-counter/Tool'), { ssr: false, loading }),
  'dev-tools/case-converter': dynamic(() => import('@/tools/dev/case-converter/Tool'), { ssr: false, loading }),
  'dev-tools/timestamp-converter': dynamic(() => import('@/tools/dev/timestamp-converter/Tool'), { ssr: false, loading }),
};

export default function ToolLoader({ id }) {
  // The tool is mounted only after hydration, so the first client render always matches the server HTML.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const Tool = map[id];
  if (!ready || !Tool) return loading();
  return <ErrorBoundary key={id}><Tool /></ErrorBoundary>;
}
