'use client';
export default function Error({ reset }) {
  return (
    <div className="wrap py-20">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="mt-2 max-w-md text-muted">The page failed to load. Your files were not uploaded anywhere. Try again, or go back to the home page.</p>
      <button className="btn btn-primary mt-6" onClick={() => reset()}>Try again</button>
    </div>
  );
}
