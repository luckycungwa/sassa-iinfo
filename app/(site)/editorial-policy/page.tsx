import { pageMetadata } from "@/lib/metadata";
import { FileText, Shield, Clock, CheckCircle, AlertTriangle, Search, UserCheck, Stethoscope } from "lucide-react";

export const metadata = pageMetadata({
  title: "Editorial Policy | SASSA Grant Hub",
  description:
    "How SASSA Grant Hub researches, sources, verifies and updates social grant information, and how corrections and reader reports are handled.",
  path: "/editorial-policy",
  absoluteTitle: true,
});

const principles = [
  {
    icon: Search,
    title: "Sourcing Standards",
    desc: "Every factual claim about grant amounts, eligibility thresholds, payment dates, and application procedures is sourced from official SASSA publications, Government Gazettes, the national budget speech, or direct statements from the Department of Social Development. We name our sources. If we cannot source it, we do not publish it as fact.",
  },
  {
    icon: Clock,
    title: "Update Cadence",
    desc: "We aim to review grant amounts promptly after official budget announcements. Payment dates are updated when SASSA publishes or revises its schedule. Policy changes are checked against Government Gazettes and official statements. Review dates are shown on content pages where available.",
  },
  {
    icon: CheckCircle,
    title: "Accuracy & Corrections",
    desc: "If you spot an error, contact us and we will investigate and correct it promptly. Substantive corrections are logged and the page date is updated. We distinguish between factual corrections (the amount changed) and clarifications (the wording was ambiguous).",
  },
  {
    icon: Shield,
    title: "Independence",
    desc: "This site is funded and operated independently by 44tagstudios. We accept no payments from government entities, grant intermediaries, or paid placement. No content is sponsored. We do not process applications or charge users for information.",
  },
  {
    icon: UserCheck,
    title: "Authorship",
    desc: "Lucky Cungwa, founder of 44tagstudios, is the editor and publisher. Digital tools, including AI-assisted drafting or editing, may support research and production. Automated output is not published without human review: the editor is responsible for checking sources, dates, calculations and instructions before publication. Author and review details are shown where available.",
  },
  {
    icon: Stethoscope,
    title: "Health and Legal Content",
    desc: "Pages about medical assessments, disability, care dependency and appeals are written from official documents only: SASSA and Department of Social Development assessment forms, the Social Assistance Act and its regulations, and published SASSA directives. These pages explain the process and the documents you need. They are not medical or legal advice. No doctor, nurse or lawyer reviews them, and we do not claim that one does. If your health or your legal position is in question, speak to a doctor, a clinic or a legal aid office. Every medical and appeals page shows this limit in a notice.",
  },
  {
    icon: AlertTriangle,
    title: "What We Do Not Do",
    desc: "We do not provide legal or financial advice or speak on behalf of SASSA. We do not process applications or check individual grant records. We do not ask visitors to submit ID numbers, grant reference numbers, PINs or banking details. Limited technical logs and optional analytics are described in the Privacy Policy. Official actions must be completed through government channels.",
  },
];

export default function EditorialPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-8">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
          <FileText className="w-6 h-6 text-accent-dark" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-ink tracking-tight">Editorial Policy</h1>
          <p className="text-sm text-muted-foreground mt-1">How this site researches, verifies, and maintains its content</p>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl p-6 space-y-3">
        <p className="text-sm text-muted-foreground leading-relaxed">
          This page explains the standards behind every article, guide, and data point on SASSA Grant Hub.
          If you want to know whether a number on this site can be trusted, this is where the answer lives.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Short version: I check everything against official government sources, I date every page so you know
          when it was last verified, and if I get something wrong, I fix it and note the correction.
        </p>
      </div>

      <div className="space-y-4">
        {principles.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className="bg-surface border border-border rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-accent-dark" />
                <h2 className="text-sm font-bold text-ink">{p.title}</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-gold/10 border border-gold/20 rounded-xl p-5">
        <h2 className="text-sm font-bold text-accent-dark mb-2">Correction History</h2>
        <p className="text-sm text-muted-foreground leading-relaxed mb-3">
          Substantive corrections to published content are logged below. Minor clarifications and formatting changes are not listed.
        </p>
        <div className="space-y-2 text-xs text-muted-foreground font-mono">
          <p><span className="text-accent-dark">2026-12-27:</span> Added the health and legal content standard. Re-checked every grant amount, means-test limit and payment date against SASSA and National Treasury figures. Corrected three errors found in that check: the income level at which the Older Person, Disability and Care Dependency grants fall to zero, and the claim that the Child Support Grant is reduced on a sliding scale.</p>
          <p><span className="text-accent-dark">2026-07-01:</span> Initial publication of editorial policy.</p>
        </div>
      </div>
    </div>
  );
}
