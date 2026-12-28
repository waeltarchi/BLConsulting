type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  align?: "center" | "left";
};

export default function SectionHeading({ eyebrow, title, subtitle, light, align = "center" }: Props) {
  const centered = align === "center";
  return (
    <div className={`mb-12 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p
        className={`mb-4 flex items-center gap-3 text-sm font-bold tracking-wide ${
          centered ? "justify-center" : ""
        } ${light ? "text-white" : "text-navy"}`}
      >
        <span className="gold-rule" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className={`text-3xl font-extrabold sm:text-4xl ${light ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg ${light ? "text-white/75" : "text-grey"}`}>{subtitle}</p>
      )}
    </div>
  );
}
