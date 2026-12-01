export default function PageHeader({ children, sub }) {
  return (
    <section className="hero-dots border-b border-line bg-mist/60">
      <div className="wrap py-12 sm:py-16">
        <h1 className="animate-fade-up text-4xl font-extrabold sm:text-5xl">{children}</h1>
        {sub && <p className="mt-3 max-w-xl animate-fade-up text-lg text-muted [animation-delay:80ms]">{sub}</p>}
      </div>
    </section>
  );
}
