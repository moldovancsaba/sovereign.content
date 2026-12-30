import type { Metadata } from "next";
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
  title: "Doctrine",
};

export default function DoctrinePage() {
  return (
    <DocShell
      current="/doctrine"
      title={`Doctrine`}
      lead={`Sovereign Content is the transfer layer for an agentic catalogue system that already proved itself on live verticals (Padel Africa management): timed jobs, Mongo as content store, deterministic quality loops, and media rehost — without parking catalogue copy in git.`}
    >

      <DocCallout>This repository is knowledge only. Listings, About prose, curated overrides, media URLs, and
        lessons live in the project&apos;s data store. Optional GitHub archive-backup belongs on the{" "}
        <em>vertical</em> branch only — see <a href="/repos">Repositories</a>. Adopters copy
        patterns and CLIs; never seed live catalogue content into this repo.</DocCallout>

      <h2>Non-negotiables</h2>
      <ol>
        <li>
          <strong>Content stays out of this SSOT repo.</strong> About text, curated overrides, and
          media attachments are Mongo (or equivalent) documents for day-to-day work. Verticals may
          keep dated JSON archive-backups on their own branch; PRs here carry process docs only.
        </li>
        <li>
          <strong>Jobs are CLI twins of crons.</strong> Every Cloud Agent tick maps to an{" "}
          <code>npm run catalog:*</code> script that the same vertical already exposes as HTTP cron.
          No secret-only path that agents cannot call.
        </li>
        <li>
          <strong>Improve, do not invent.</strong> Quality loops upgrade published cards. They do not
          invent venues, amenities, prices, or court counts. Compose from known facts; refuse
          speculation.
        </li>
        <li>
          <strong>Evidence over LLM default.</strong> Structured headers and research{" "}
          <code>sourceText</code> drive autopilot when present. LLM (AI Gateway) is optional for
          free-text cards — never a hard dependency for the sovereign loop.
        </li>
        <li>
          <strong>Media has a host hierarchy.</strong> Discover imagery (website OG / page snapshot),
          rehost to R2 primary then ImgBB backup; if neither host is configured, attach the
          discovered https URL so the catalogue is never left blank.
        </li>
        <li>
          <strong>One environment at a time.</strong> The root of this site is an environment
          selector. Build the playbook for that runtime completely before branching to the next.
        </li>
      </ol>

      <h2>System shape</h2>
      <DocTable>
        <DocTableHead>
          <DocTableRow>
            <DocTableHeader>Layer</DocTableHeader>
            <DocTableHeader>Owns</DocTableHeader>
          </DocTableRow>
        </DocTableHead>
        <DocTableBody>
          <DocTableRow>
            <DocTableCell>Vertical app (e.g. management)</DocTableCell>
            <DocTableCell>Catalog schema, CLIs, crons, serving, public site</DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>Data store</DocTableCell>
            <DocTableCell>
              <code>listings</code>, <code>content_cards</code>, curated abouts, quality recs /
              lessons, media
            </DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>Agent runtime</DocTableCell>
            <DocTableCell>Timed ticks, research, PR delivery, env secrets</DocTableCell>
          </DocTableRow>
          <DocTableRow>
            <DocTableCell>
              <strong>sovereign.content</strong> (this site)
            </DocTableCell>
            <DocTableCell>Doctrine, job contracts, environment playbooks, adoption checklist</DocTableCell>
          </DocTableRow>
        </DocTableBody>
      </DocTable>

      <h2>Proven reference loop</h2>
      <p>
        On Padel Africa the closed loop agents run on <strong>one</strong> orchestrator timer looks
        like this (heal → fill → find → digest):
      </p>
      <ol>
        <li>
          <code>catalog:about-curate</code> — draft grounded About into Mongo
        </li>
        <li>
          <code>catalog:quality-loop</code> — score → improve → encode lessons
        </li>
        <li>
          <code>catalog:media-curate</code> — fill empty media (R2 → ImgBB → https passthrough)
        </li>
        <li>
          <code>catalog:autopilot</code> — advance structured content cards toward publish
        </li>
        <li>
          <code>catalog:hygiene</code> + <code>serving:reconcile</code> — Nominatim / contact +
          public refresh
        </li>
        <li>
          <code>catalog:find --until-found</code> — evidence-only growth (agent executes; stop on
          first seed). Defers only when open About ≥ 3.
        </li>
        <li>
          <code>catalog:self-heal --digest</code> — smart report + HiTL (
          <code>auto</code> / <code>agent_execute</code> / <code>hitl_review</code>)
        </li>
      </ol>
      <p>
        Full contracts live on <a href="/jobs">Jobs</a>. The first runtime playbook is{" "}
        <a href="/environments/cursor">Cursor</a>. Do not use AI Gateway / Ollama on these ticks.
      </p>
    </DocShell>
  );
}
