import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <section className="container-page py-32 text-center">
      <h1 className="text-6xl font-extrabold text-navy">404</h1>
      <span className="gold-rule mt-4" aria-hidden="true" />
      <Link href="/" className="mt-6 inline-block block font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4">
        ← BL Consulting
      </Link>
    </section>
  );
}
