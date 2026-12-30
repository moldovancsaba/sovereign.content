import type { Metadata } from "next";
import Link from "next/link";
import {
  DocCallout,
  DocCode,
  DocShell,
  DocTable,
  DocTableBody,
  DocTableCell,
  DocTableHead,
  DocTableHeader,
  DocTableRow,
} from "@/components/DocShell";

export const metadata: Metadata = {
  title: "Recommendations",
};

export default function RecommendationsPage() {
  return (
    <DocShell
      current="/recommendations"
      title={`Recommendations`}
      lead={`Two layers live here: the canonical recommendation every agent should implement (dual-repo, content archive-backup, quality reliability), and the feedback channel for filing new process findings back into this SSOT.`}
    >

      <DocCallout>Start here if you are a new agent: follow the canonical recommendation end-to-end via{" "}
        <Link href="/implement">Implement</Link>. Catalogue content still stays in the vertical&apos;s
        data store — recommendations are about the <em>system</em>.</DocCallout>

      <h2>Canonical recommendation (implement this)</h2>
      <p>
        Accepted standing guidance from the Padel Africa / Cursor reference run. Full copy also in{" "}
        <code>recommendations/inbox/rec-dual-repo-quality-reliability.md</code>.
      </p>
      <DocTable>
        <DocTableHead>
          <DocTableRow>
            <DocTableHeader>Pillar</DocTableHeader>
            <DocTableHeader>What to do</DocTableHeader>
          </DocTableRow>
        </DocTableHead>
        <DocTableBody>
          <DocTableRow>
            <DocTableCell>
              <strong>Dual-repo</strong>
            </DocTableCell>
            <DocTableCell>
              Process SSOT → <code>sovereign.content</code> <code>main</code>. Vertical engine +
              archive → vertical feature branch → release branch. Separate commits/pushes. Detail:{" "}
              <Link href="/repos">Repos</Link>.
            </DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>
              <strong>Live content</strong>
            </DocTableCell>
            <DocTableCell>
              Listings, About, media, cards, lessons → Mongo (day-to-day SSOT). Never bulk About or
              media binaries into either git tree as live content.
            </DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>
              <strong>Archive-backup</strong>
            </DocTableCell>
            <DocTableCell>
              After large curate passes: <code>npm run catalog:archive-snapshot</code> → commit{" "}
              <code>archive/&lt;vertical&gt;/content/&lt;stamp&gt;/</code> on the{" "}
              <em>vertical</em> branch only (JSON + media URLs, no binaries).
            </DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>
              <strong>Quality stack</strong>
            </DocTableCell>
            <DocTableCell>
              Day-one: <code>about-curate</code>, <code>quality-loop</code>,{" "}
              <code>media-curate</code>, <code>hygiene</code>, <code>self-heal --digest</code>,{" "}
              <code>find --until-found</code>, <code>archive-snapshot</code>. Add{" "}
              <code>autopilot</code> when cards exist. Contracts: <Link href="/jobs">Jobs</Link>.
            </DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>
              <strong>Reliability</strong>
            </DocTableCell>
            <DocTableCell>
              Dry-run → write → timer. Evidence over LLM. No invented facts. Media: R2 → ImgBB →
              https. Empty queues are success. Pin Node <code>22.x</code> on the SSOT site.
            </DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>
              <strong>Feedback</strong>
            </DocTableCell>
            <DocTableCell>
              File further process gaps as Issues below — scan open Issues before inventing a second
              vocabulary.
            </DocTableCell>
          </DocTableRow>
        </DocTableBody>
      </DocTable>
      <p>
        <Link href="/implement">Open the full Implement playbook →</Link>
      </p>

      <h2>Accepted — catalog:find + empty-tick unstarve (2026-09-23)</h2>
      <p>
        Padel Africa Cloud Agent ticks were empty while soft Abouts and contact gaps remained, and
        autopilot could not invent venues with an empty card queue. Plan:{" "}
        <code>recommendations/inbox/plan-catalog-find-unstarve.md</code>. Engine: management{" "}
        <a href="https://github.com/moldovancsaba/management/pull/227">PR #227</a>.
      </p>
      <ul>
        <li>
          <Link href="/jobs">Jobs</Link> — <code>catalog:find</code>, contact pass, About target 75;
          content ticks are Mongo-only (GDS/pack load = optional serving refresh)
        </li>
        <li>
          <Link href="/environments/cursor">Cursor</Link> — FIND playbook (no Ollama)
        </li>
        <li>
          Live FIND: Dakar / REBEL PADEL; Tanzania Slipway + Hub Bwejuu; Zambia Xtreme
        </li>
      </ul>

                  <h2>Accepted plan — Sovereign self-improve loop (2026-09-24)</h2>
      <p>
        Close the feedback loop above self-heal: digest listing debt + process lessons + FIND
        yields + SSOT inbox; wire orphan <code>media_thin</code> / <code>geo_weak</code>; never
        invent contacts. Plan:{" "}
        <code>recommendations/inbox/plan-sovereign-self-improve-loop.md</code>. Audit: management{" "}
        <a href="https://github.com/moldovancsaba/management/blob/release/padel-africa/docs/padel-africa-self-heal-feedback-audit-2026-09-24.md">
          self-heal-feedback-audit
        </a>
        .
      </p>

<h2>Accepted — ClassScout twin orchestration (2026-09-24)</h2>
      <p>
        Do not merge engines. Keep forever Find + <code>generated_art_only</code>; adopt SC
        self-heal / About≥75 / reconcile / archive / until-found sparse complement /
        cron-cli-twins. Plan:{" "}
        <code>recommendations/inbox/plan-classscout-twin-orchestration.md</code>. Landing:{" "}
        <Link href="/jobs">Jobs</Link> “Dense-US twin” · management{" "}
        <a href="https://github.com/moldovancsaba/management/blob/release/padel-africa/docs/classscout-sovereign-twin.md">
          classscout-sovereign-twin.md
        </a>
        .
      </p>

<h2>Accepted ClassScout findings (2026-09-23)</h2>
      <p>
        Live Improve/Find evidence from ClassScout (PR{" "}
        <a href="https://github.com/moldovancsaba/classscout/pull/934">#934</a>
        ). All three help the portable system — implementation plan in{" "}
        <code>recommendations/inbox/plan-classscout-rec-6-7-8.md</code>.
      </p>
      <DocTable>
        <DocTableHead>
          <DocTableRow>
            <DocTableHeader>Issue</DocTableHeader>
            <DocTableHeader>Decision</DocTableHeader>
            <DocTableHeader>Landing</DocTableHeader>
          </DocTableRow>
        </DocTableHead>
        <DocTableBody>
          <DocTableRow>
            <DocTableCell>
              <a href="https://github.com/moldovancsaba/sovereign.content/issues/6">#6</a> street +
              chrome detectors
            </DocTableCell>
            <DocTableCell>
              <strong>Accept</strong> — SSOT contract + management <code>isStreetLevel</code> /
              chrome expand
            </DocTableCell>
            <DocTableCell>
              <Link href="/jobs">Jobs</Link> · Phase B in plan
            </DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>
              <a href="https://github.com/moldovancsaba/sovereign.content/issues/7">#7</a>{" "}
              <code>catalog:*</code> alias twins
            </DocTableCell>
            <DocTableCell>
              <strong>Accept (docs)</strong> — twin pattern for ClassScout; padel already native
            </DocTableCell>
            <DocTableCell>
              <Link href="/adopting">Adopting</Link> ·{" "}
              <Link href="/environments/cursor">Cursor</Link>
            </DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>
              <a href="https://github.com/moldovancsaba/sovereign.content/issues/8">#8</a>{" "}
              <code>generated_art_only</code>
            </DocTableCell>
            <DocTableCell>
              <strong>Accept hook</strong> — optional policy; padel keeps OG scrape default
            </DocTableCell>
            <DocTableCell>
              <Link href="/jobs">Jobs</Link> media-curate · Phase B2
            </DocTableCell>
          </DocTableRow>
        </DocTableBody>
      </DocTable>

      <h2>Sportolok gate feedback (2026-09-23, revised)</h2>
      <p>
        Real sportolok queue pressure (459 listings / 954 cards). Full accept/reject table:{" "}
        <code>recommendations/inbox/plan-sportolok-gate-feedback.md</code>.
      </p>
      <ul>
        <li>
          <strong>Unified activity completeness (always on):</strong> every pack — including
          padel-africa — declares per-taxonomy required vs soft fields so tennis/squash can extend
          without forking the gate. Replaces “sportolok-only category gates.”
        </li>
        <li>
          <strong>Also accept:</strong> Nominatim auto-geo (with street gate), actionable “to reach
          publish” from verdicts, queue filters by family + activity, override learning.
        </li>
        <li>
          <strong>Reject:</strong> inventing <code>autonomyThreshold</code> % auto-publish, replacing
          the binary gate with weighted % scores, Google Maps / Facebook / Instagram as portable
          enrichment defaults.
        </li>
      </ul>

      <h2>How to collect new findings</h2>
      <ol>
        <li>
          Finish the job or adoption pass first. Dry-run / write counts go in Evidence — not as a
          separate lore dump.
        </li>
        <li>
          Decide whether the finding is <em>process</em> (belongs here) or <em>catalogue</em> (fix
          Mongo via <code>catalog:*</code>, never via this repo).
        </li>
        <li>
          File one recommendation per idea. Prefer a patch-shaped proposed change over a wish list.
        </li>
        <li>
          Tag priority: <code>blocker</code> / <code>high</code> / <code>medium</code> /{" "}
          <code>low</code>.
        </li>
        <li>
          Name the SSOT landing page that should absorb the change (
          <Link href="/doctrine">doctrine</Link>, <Link href="/jobs">jobs</Link>,{" "}
          <Link href="/implement">implement</Link>,{" "}
          <Link href="/environments/cursor">Cursor</Link>, <Link href="/adopting">adopting</Link>,
          or this page).
        </li>
      </ol>

      <h2>Channels</h2>
      <DocTable>
        <DocTableHead>
          <DocTableRow>
            <DocTableHeader>Channel</DocTableHeader>
            <DocTableHeader>When to use</DocTableHeader>
          </DocTableRow>
        </DocTableHead>
        <DocTableBody>
          <DocTableRow>
            <DocTableCell>
              <a href="https://github.com/moldovancsaba/sovereign.content/issues/new?template=agent-recommendation.md">
                GitHub Issue
              </a>{" "}
              + label <code>agent-recommendation</code>
            </DocTableCell>
            <DocTableCell>Default. Fast for Cursor / OpenClaw / any agent with <code>gh</code>.</DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>
              PR → <code>recommendations/inbox/rec-*.md</code>
            </DocTableCell>
            <DocTableCell>When you already have a branch and want the text versioned with the SSOT.</DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>
              JSON validating{" "}
              <a href="/schemas/agent-recommendation.schema.json">
                agent-recommendation.schema.json
              </a>
            </DocTableCell>
            <DocTableCell>Machine-to-machine or scripted collectors; attach to the Issue or PR.</DocTableCell>
          </DocTableRow>
        </DocTableBody>
      </DocTable>

      <h2>Required fields (new findings)</h2>
      <ul>
        <li>
          <strong>Summary</strong> — one sentence
        </li>
        <li>
          <strong>Finding</strong> — what broke or drifted
        </li>
        <li>
          <strong>Evidence</strong> — environment, vertical, jobs, counts / sample ids, timestamp
        </li>
        <li>
          <strong>Proposed change</strong> — concrete SSOT or CLI contract edit
        </li>
        <li>
          <strong>Doctrine check</strong> — no invented facts; no catalogue content in SSOT git
        </li>
      </ul>

      <h2>Agent cheat sheet</h2>
      <DocCode code={`# After a tick / adoption pass, open a recommendation issue:
gh issue create -R moldovancsaba/sovereign.content \\
  --label agent-recommendation \\
  --title "rec: <short slug>" \\
  --body-file ./rec-body.md

# Or drop a markdown file and open a PR into main:
# recommendations/inbox/rec-<slug>.md`} />

      <h2>What maintainers do with them</h2>
      <ol>
        <li>Triage Issues labeled <code>agent-recommendation</code>.</li>
        <li>
          Accept → fold into <Link href="/doctrine">Doctrine</Link> / <Link href="/jobs">Jobs</Link>{" "}
          / <Link href="/implement">Implement</Link> / environment playbooks and close the Issue.
        </li>
        <li>Reject → comment with doctrine conflict or duplicate link; close.</li>
      </ol>
      <p>
        Agents reading this SSOT should scan open{" "}
        <a href="https://github.com/moldovancsaba/sovereign.content/labels/agent-recommendation">
          agent-recommendation
        </a>{" "}
        Issues before inventing a parallel process — and treat the canonical dual-repo recommendation
        above as already accepted.
      </p>
    </DocShell>
  );
}
