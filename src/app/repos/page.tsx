import type { Metadata } from "next";
import Link from "next/link";
import {
  DocCallout,
  DocShell,
  DocTable,
  DocTableBody,
  DocTableCell,
  DocTableHead,
  DocTableHeader,
  DocTableRow,
} from "@/components/DocShell";

export const metadata: Metadata = {
  title: "Repositories",
};

export default function RepositoriesPage() {
  return (
    <DocShell
      current="/repos"
      title={`Repositories`}
      lead={`The sovereign system spans two GitHub repositories. Agents must commit and push them separately — never mix process SSOT into a vertical tree or park vertical code only in this docs repo.`}
    >

      <DocCallout>This site (<code>sovereign.content</code> → <code>main</code>) is process transfer knowledge.
        Live catalogue content stays in each vertical&apos;s Mongo. Optional GitHub archive-backup of
        content lives on the <em>vertical</em> branch only.</DocCallout>

      <h2>Split</h2>
      <DocTable>
        <DocTableHead>
          <DocTableRow>
            <DocTableHeader>Concern</DocTableHeader>
            <DocTableHeader>Repository</DocTableHeader>
            <DocTableHeader>Push target</DocTableHeader>
          </DocTableRow>
        </DocTableHead>
        <DocTableBody>
          <DocTableRow>
            <DocTableCell>Doctrine, jobs, playbooks, recommendations</DocTableCell>
            <DocTableCell>
              <a href="https://github.com/moldovancsaba/sovereign.content">
                moldovancsaba/sovereign.content
              </a>
            </DocTableCell>
            <DocTableCell>
              <code>main</code> (Vercel → this site)
            </DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>Padel Africa engine, CLIs, vertical docs, content archive</DocTableCell>
            <DocTableCell>
              <a href="https://github.com/moldovancsaba/management">moldovancsaba/management</a>
            </DocTableCell>
            <DocTableCell>
              Feature branch → <code>release/padel-africa</code>
            </DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>Live listings / About / media</DocTableCell>
            <DocTableCell>Mongo (<code>padel-africa</code>)</DocTableCell>
            <DocTableCell>—</DocTableCell>
          </DocTableRow>
        </DocTableBody>
      </DocTable>

      <h2>Commit rules</h2>
      <ol>
        <li>
          Touching SSOT pages, schemas, or recommendation templates → commit here, push{" "}
          <code>main</code>.
        </li>
        <li>
          Touching <code>catalog:*</code>, media/quality code, research seeds, or{" "}
          <code>archive/padel-africa/</code> → commit on the management padel branch and push that
          branch.
        </li>
        <li>
          Improving published catalogue copy or media → Mongo via jobs; optionally refresh the
          vertical archive snapshot afterward.
        </li>
        <li>
          Process findings → <Link href="/recommendations">Recommendations</Link> Issues on this
          repo.
        </li>
      </ol>

      <h2>Content archive-backup (vertical only)</h2>
      <p>
        Recommended: keep a dated JSON backup of catalogue facts on the padel-africa branch under{" "}
        <code>archive/padel-africa/content/</code> via{" "}
        <code>npm run catalog:archive-snapshot</code> in management. That is recovery/audit — not
        live SSOT, and never belongs in <code>sovereign.content</code>. After large curate passes,
        commit the new stamp on the vertical feature branch and push.
      </p>

      <h2>Also see</h2>
      <ul>
        <li>
          <Link href="/implement">Implement</Link> — full agent playbook
        </li>
        <li>
          <Link href="/recommendations">Recommendations</Link> — canonical dual-repo recommendation
        </li>
        <li>
          <Link href="/doctrine">Doctrine</Link>
        </li>
        <li>
          <Link href="/environments/cursor">Cursor playbook</Link>
        </li>
        <li>
          <Link href="/adopting">Adopting</Link>
        </li>
      </ul>
    </DocShell>
  );
}
