export default function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="navy-pattern py-16 text-center text-white sm:py-20">
      <div className="container-page">
        <span className="gold-rule" aria-hidden="true" />
        <h1 className="mt-5 text-4xl font-extrabold sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/75">{subtitle}</p>
      </div>
    </section>
  );
}
