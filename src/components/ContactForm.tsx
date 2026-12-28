"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Plus, Send, Trash2 } from "lucide-react";
import {
  ACADEMIC_YEARS, AGE_MAX, AGE_MIN, EMAIL_RE, LEVEL_CODES, MAX_DIPLOMAS, PHONE_RE, TARGET_CODES, TEACHING_CODES,
  emptyDiploma, invalidDiplomaFields, type Diploma,
} from "@/config/form";

type Status = "idle" | "sending" | "success" | "error" | "invalid";
type Sent = { firstName: string; email: string; confirmed: boolean };
/** Nom d'un champ ; pour un diplôme : « diplomas.0.school », « diplomas.1.level »… */
type FieldName = string;
/** `id` : clé stable quand on ajoute ou supprime un diplôme */
type DiplomaRow = Diploma & { id: number };

/**
 * Sections du formulaire : chaque section terminée ajoute la même part à la barre (4 sections = 25 % chacune).
 * `owns` = champs vérifiés avant de passer à la section suivante.
 */
const STEPS: { id: "identity" | "studies" | "project" | "note"; owns: (f: FieldName) => boolean }[] = [
  { id: "identity", owns: (f) => ["firstName", "lastName", "age", "email", "phone", "city"].includes(f) },
  { id: "studies", owns: (f) => f.startsWith("diplomas.") },
  { id: "project", owns: (f) => ["academicYear", "target", "field", "teaching"].includes(f) },
  { id: "note", owns: () => false },
];
const LAST_STEP = STEPS.length - 1;

const baseInput =
  "w-full rounded-lg border bg-white px-4 py-3 text-navy outline-none transition placeholder:text-grey/60 focus:ring-2";
const okInput = "border-line focus:border-navy focus:ring-gold/40";
const errInput = "border-danger focus:border-danger focus:ring-danger/20";

function Field({
  label,
  required,
  optional,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  optional?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-semibold text-navy">
        {label}
        {required && <span className="text-danger"> *</span>}
        {optional && <span className="font-normal text-grey"> ({optional})</span>}
      </span>
      {children}
    </label>
  );
}

function Select({ invalid, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }) {
  return (
    <div className="relative">
      <select
        {...props}
        aria-invalid={invalid || undefined}
        className={`${baseInput} ${invalid ? errInput : okInput} appearance-none pr-10 invalid:text-grey/70`}
      >
        {children}
      </select>
      <ChevronDown size={18} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-navy/60" />
    </div>
  );
}

/** Barre de progression : pourcentage des sections déjà terminées */
function Progress({ done, label, title }: { done: number; label: string; title?: string }) {
  const percent = Math.round((done / STEPS.length) * 100);
  return (
    <div>
      <div className="mb-2 flex items-end justify-between gap-4">
        <span>
          <span className="block text-xs font-medium text-grey">{label}</span>
          {title && <span className="block text-lg font-extrabold leading-tight text-navy">{title}</span>}
        </span>
        <span className="text-lg font-extrabold text-navy">{percent} %</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="h-3 overflow-hidden rounded-full bg-navy-light"
      >
        <span className="block h-full rounded-full bg-gold transition-all duration-700 ease-out" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export default function ContactForm() {
  const t = useTranslations("contact.form");
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Set<FieldName>>(new Set());
  const nextId = useRef(1);
  const [diplomas, setDiplomas] = useState<DiplomaRow[]>([{ ...emptyDiploma(), id: 0 }]);
  const [academicYear, setAcademicYear] = useState<string>(ACADEMIC_YEARS[0]);
  const [sent, setSent] = useState<Sent | null>(null);
  const [step, setStep] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const stepRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const successTitleRef = useRef<HTMLHeadingElement>(null);

  // Écran de succès : on le fait défiler à l'écran et on y place le focus (lecteurs d'écran)
  useEffect(() => {
    if (!sent) return;
    successRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    successTitleRef.current?.focus({ preventScroll: true });
  }, [sent]);

  /** Change de section, remonte en haut du formulaire et y place le focus */
  function goTo(next: number) {
    setStep(next);
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      stepRef.current?.focus({ preventScroll: true });
    });
  }

  const cls = (name: FieldName) => `${baseInput} ${errors.has(name) ? errInput : okInput}`;
  const clearError = (name: FieldName) =>
    errors.has(name) && setErrors((prev) => { const next = new Set(prev); next.delete(name); return next; });

  const updateDiploma = (id: number, key: keyof Diploma, value: string) =>
    setDiplomas((list) => list.map((d) => (d.id === id ? { ...d, [key]: value } : d)));
  const addDiploma = () => setDiplomas((list) => [...list, { ...emptyDiploma(), id: nextId.current++ }]);
  function removeDiploma(id: number) {
    setDiplomas((list) => list.filter((d) => d.id !== id));
    setErrors(new Set());
  }

  function validate(d: Record<string, string>) {
    const e = new Set<FieldName>();
    if (!d.lastName?.trim()) e.add("lastName");
    if (!d.firstName?.trim()) e.add("firstName");
    const age = Number(d.age);
    if (!Number.isInteger(age) || age < AGE_MIN || age > AGE_MAX) e.add("age");
    if (!EMAIL_RE.test(d.email?.trim() ?? "")) e.add("email");
    if (!PHONE_RE.test(d.phone?.trim() ?? "")) e.add("phone");
    if (!d.city?.trim()) e.add("city");
    diplomas.forEach((dip, i) => invalidDiplomaFields(dip).forEach((key) => e.add(`diplomas.${i}.${key}`)));
    if (!d.target) e.add("target");
    if (!d.teaching) e.add("teaching");
    if (!d.field?.trim()) e.add("field");
    return e;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(
      [...new FormData(form)].filter(([name]) => !name.startsWith("diplomas.")),
    ) as Record<string, string>;

    // Avant la dernière section : on vérifie les champs de la section, puis on avance.
    // À l'envoi : on revérifie tout et on revient à la première section incorrecte.
    const all = validate(data);
    const isLast = step === LAST_STEP;
    const found = isLast ? all : new Set([...all].filter(STEPS[step].owns));
    setErrors(found);
    if (found.size) {
      const bad = STEPS.findIndex((st) => [...found].some(st.owns));
      if (bad !== step) setStep(bad);
      setStatus("invalid");
      requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    if (!isLast) {
      setStatus("idle");
      goTo(step + 1);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, diplomas: diplomas.map(({ id: _id, ...d }) => d), locale }),
      });
      if (!res.ok) throw new Error();
      const json = (await res.json().catch(() => ({}))) as { confirmed?: boolean };
      form.reset();
      setDiplomas([{ ...emptyDiploma(), id: nextId.current++ }]);
      setAcademicYear(ACADEMIC_YEARS[0]);
      setStep(0);
      setStatus("success");
      setSent({ firstName: data.firstName.trim(), email: data.email.trim(), confirmed: json.confirmed === true });
    } catch {
      setStatus("error");
    }
  }

  if (sent) {
    return (
      <div
        ref={successRef}
        id="formulaire"
        role="status"
        className="scroll-mt-28 rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-line sm:p-12"
      >
        <div className="mb-8 text-left">
          <Progress done={STEPS.length} label={t("progressDone")} />
        </div>
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold text-navy">
          <Check size={32} strokeWidth={3} />
        </span>
        <h3 ref={successTitleRef} tabIndex={-1} className="mt-6 text-2xl font-extrabold text-navy outline-none">
          {t("successTitle", { firstName: sent.firstName })}
        </h3>
        {sent.confirmed && (
          <>
            <p className="mt-4 text-body">
              {t.rich("successEmail", { email: sent.email, b: (c) => <strong className="break-all text-navy">{c}</strong> })}
            </p>
            <p className="mt-1 text-sm text-grey">{t("successSpam")}</p>
          </>
        )}
        <p className="mt-4 font-medium text-navy">{t("successNext")}</p>
        <button
          type="button"
          onClick={() => { setSent(null); setStatus("idle"); setErrors(new Set()); }}
          className="mt-8 inline-flex items-center justify-center rounded-lg border-2 border-navy px-6 py-3 font-bold text-navy transition hover:bg-navy hover:text-white"
        >
          {t("successAgain")}
        </button>
      </div>
    );
  }

  // Diplôme en cours : on demande l'année prévue
  const gradYearLabel = (code: string) => t(code.endsWith("_current") ? "gradYearExpected" : "gradYear");
  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onChange={(e) => clearError((e.target as unknown as HTMLInputElement).name as FieldName)}
      noValidate
      id="formulaire"
      className="scroll-mt-28 space-y-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8"
    >
      <Progress done={step} label={t("progress", { step: step + 1, total: STEPS.length })} title={t(`steps.${STEPS[step].id}`)} />
      <div ref={stepRef} tabIndex={-1} className="sr-only" aria-live="polite">
        {t("progress", { step: step + 1, total: STEPS.length })} — {t(`steps.${STEPS[step].id}`)}
      </div>

      {/* Toutes les sections restent dans la page (cachées) pour garder les réponses quand on revient en arrière */}
      {/* Section 1 : identité et coordonnées */}
      <div className={`gap-4 sm:grid-cols-2 ${step === 0 ? "grid" : "hidden"}`}>
        {([
          ["firstName", "text", "given-name"],
          ["lastName", "text", "family-name"],
          ["age", "number", "off"],
          ["email", "email", "email"],
          ["phone", "tel", "tel"],
          ["city", "text", "address-level2"],
        ] as const).map(([name, type, autoComplete]) => (
          <Field key={name} label={t(name)} required>
            <input
              name={name}
              type={type}
              autoComplete={autoComplete}
              placeholder={t(`placeholders.${name}`)}
              {...(name === "age" && { inputMode: "numeric" as const, min: AGE_MIN, max: AGE_MAX })}
              aria-invalid={errors.has(name) || undefined}
              className={cls(name)}
            />
          </Field>
        ))}
      </div>

      {/* Section 2 : diplômes (un ou plusieurs) */}
      <div className={step === 1 ? "space-y-5" : "hidden"}>
        {diplomas.map((d, i) => {
          const name = (key: keyof Diploma) => `diplomas.${i}.${key}`;
          const bind = (key: keyof Diploma) => ({
            name: name(key),
            value: d[key],
            onChange: (e: { target: { value: string } }) => updateDiploma(d.id, key, e.target.value),
          });
          const input = (key: keyof Diploma, label: string, placeholder: string, extra = {}, className = "") => (
            <Field label={label} required className={className}>
              <input
                {...bind(key)}
                {...extra}
                autoComplete="off"
                placeholder={placeholder}
                aria-invalid={errors.has(name(key)) || undefined}
                className={cls(name(key))}
              />
            </Field>
          );
          return (
            <fieldset key={d.id} className={diplomas.length > 1 ? "rounded-xl border border-line bg-surface p-4 sm:p-5" : ""}>
              {diplomas.length > 1 && (
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="font-extrabold text-navy">{t("diploma", { n: i + 1 })}</span>
                  {i > 0 && (
                    <button
                      type="button"
                      onClick={() => removeDiploma(d.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-danger hover:underline"
                    >
                      <Trash2 size={15} /> {t("removeDiploma")}
                    </button>
                  )}
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t("level")} required className="sm:col-span-2">
                  <Select {...bind("level")} required autoFocus={i > 0} invalid={errors.has(name("level"))}>
                    <option value="" disabled>{t("levelPlaceholder")}</option>
                    {LEVEL_CODES.map((code) => (
                      <option key={code} value={code}>{t(`levelOptions.${code}`)}</option>
                    ))}
                  </Select>
                </Field>
                {d.level === "other" && input("levelOther", t("levelOther"), t("levelOtherPlaceholder"), { autoFocus: true }, "sm:col-span-2")}
                {input("school", t("school"), t("placeholders.school"), {}, "sm:col-span-2")}
                {input("schoolField", t("schoolField"), t("placeholders.schoolField"))}
                {input("gradYear", gradYearLabel(d.level), t("placeholders.gradYear"), { inputMode: "numeric", maxLength: 4 })}
              </div>
            </fieldset>
          );
        })}
        {diplomas.length < MAX_DIPLOMAS && (
          <button
            type="button"
            onClick={addDiploma}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-navy/30 px-5 py-3 font-bold text-navy transition hover:border-gold hover:bg-gold/10"
          >
            <Plus size={18} /> {t("addDiploma")}
          </button>
        )}
      </div>

      {/* Section 3 : projet d'études */}
      <div className={`gap-4 sm:grid-cols-2 ${step === 2 ? "grid" : "hidden"}`}>
        <p className="text-sm text-grey sm:col-span-2">{t("projectIntro", { year: academicYear })}</p>
        <Field label={t("academicYear")} required>
          <Select name="academicYear" value={academicYear} onChange={(e) => setAcademicYear(e.target.value)} invalid={errors.has("academicYear")}>
            {ACADEMIC_YEARS.map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </Select>
        </Field>
        <Field label={t("target")} required>
          <Select name="target" defaultValue="" required invalid={errors.has("target")}>
            <option value="" disabled>{t("selectPlaceholder")}</option>
            {TARGET_CODES.map((code) => (
              <option key={code} value={code}>{t(`targetOptions.${code}`)}</option>
            ))}
          </Select>
        </Field>
        <Field label={t("field")} required className="sm:col-span-2">
          <input
            name="field"
            autoComplete="off"
            placeholder={t("placeholders.field")}
            aria-invalid={errors.has("field") || undefined}
            className={cls("field")}
          />
        </Field>
        <Field label={t("teaching")} required>
          <Select name="teaching" defaultValue="" required invalid={errors.has("teaching")}>
            <option value="" disabled>{t("selectPlaceholder")}</option>
            {TEACHING_CODES.map((code) => (
              <option key={code} value={code}>{t(`teachingOptions.${code}`)}</option>
            ))}
          </Select>
        </Field>
        <Field label={t("preferredCity")} optional={t("optional")}>
          <input name="preferredCity" autoComplete="off" placeholder={t("placeholders.preferredCity")} className={cls("preferredCity")} />
        </Field>
      </div>

      {/* Section 4 : note ou question (facultatif) */}
      <div className={step === LAST_STEP ? "" : "hidden"}>
        <Field label={t("message")} optional={t("optional")}>
          <textarea name="message" rows={6} placeholder={t("placeholders.message")} className={`${baseInput} ${okInput}`} />
        </Field>
      </div>

      {/* Champ anti-spam invisible */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex flex-col-reverse gap-3 sm:flex-row">
        {step > 0 && (
          <button
            type="button"
            disabled={status === "sending"}
            onClick={() => { setStatus("idle"); setErrors(new Set()); goTo(step - 1); }}
            className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-navy px-6 py-3 font-bold text-navy transition hover:bg-navy hover:text-white disabled:opacity-60"
          >
            <ArrowLeft size={18} /> {t("back")}
          </button>
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3.5 font-bold text-navy transition hover:bg-gold-dark disabled:opacity-60"
        >
          {step < LAST_STEP ? (
            <>{t("next")} <ArrowRight size={18} /></>
          ) : (
            <><Send size={18} /> {status === "sending" ? t("sending") : t("submit")}</>
          )}
        </button>
      </div>

      <div aria-live="polite">
        {status === "error" && <p className="rounded-lg bg-danger/10 p-3 text-sm font-medium text-danger">{t("error")}</p>}
        {status === "invalid" && errors.size > 0 && <p className="rounded-lg bg-danger/10 p-3 text-sm font-medium text-danger">{t("required")}</p>}
      </div>
    </form>
  );
}
