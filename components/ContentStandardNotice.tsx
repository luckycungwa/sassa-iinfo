import Link from "next/link";
import { Stethoscope, Scale } from "lucide-react";

/**
 * Standing notice for pages about medical assessments and appeals.
 *
 * The site has no clinician or lawyer on the team, so it never claims one.
 * The notice says who is responsible for the page and where to get real
 * medical or legal help.
 */
export default function ContentStandardNotice({ kind }: { kind: "medical" | "legal" }) {
  const isMedical = kind === "medical";
  const Icon = isMedical ? Stethoscope : Scale;

  return (
    <div className="mb-6 rounded-xl border border-border bg-surface-dim/40 p-4">
      <p className="flex items-center gap-1.5 text-xs font-bold text-ink uppercase tracking-wider">
        <Icon className="w-3.5 h-3.5 text-accent-dark" aria-hidden="true" />
        {isMedical ? "About this health information" : "About this legal information"}
      </p>
      <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
        {isMedical
          ? "This page explains SASSA's assessment process from official SASSA and Department of Social Development documents. It is not medical advice and no doctor or nurse reviews it. A doctor, clinic or district surgeon decides your medical assessment, not this website. Speak to your clinic or doctor about your own health."
          : "This page explains the appeal steps from official SASSA, Department of Social Development and Social Assistance Act material. It is not legal advice and no lawyer reviews it. For help with your own case, contact SASSA or a legal aid office."}{" "}
        <Link href="/editorial-policy" className="font-bold text-accent-dark hover:underline">
          Read the editorial policy
        </Link>
        .
      </p>
    </div>
  );
}
