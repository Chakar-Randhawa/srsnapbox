import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="wrap py-20">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 max-w-md text-muted">That address does not exist. Try one of our tools instead.</p>
      <div className="mt-6 flex gap-3"><Link href="/pdf-tools/" className="btn btn-primary">PDF tools</Link><Link href="/image-tools/" className="btn">Image tools</Link></div>
    </div>
  );
}
