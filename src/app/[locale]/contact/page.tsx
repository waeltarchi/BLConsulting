import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { languageAlternates } from "@/i18n/routing";
import PageHeader from "@/components/PageHeader";
import ContactSection from "@/components/ContactSection";
import Office from "@/components/Office";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: {
      canonical: `/${locale}/contact`,
      languages: languageAlternates("/contact"),
    },
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contactPage");

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <ContactSection showHeading={false} />
      <Office />
    </>
  );
}
