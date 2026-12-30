"use client";

import Link from "next/link";
import { GdsGeneratedThumbnail } from "@sovereignsquad/gds";
import {
  AccentPanel,
  BodyText,
  Button,
  EditorialCard,
  EditorialHero,
  FeatureBand,
  GdsBadge,
  GdsBox,
  GdsIcon,
  GdsStack,
  LabelText,
  MetadataText,
  SectionTitle,
  SimpleGrid,
} from "@sovereignsquad/gds/client";
import { artworkColors } from "@/theme/site";
import { ENVIRONMENTS } from "@/lib/environments";

function EnvironmentArtwork({ name }: { name: string }) {
  return (
    <GdsGeneratedThumbnail
      seed={name}
      categories={[{ key: "environment", label: name, icon: "Launch" }]}
      colors={artworkColors}
      aspectRatio="16:9"
      badges="none"
    />
  );
}

export default function HomePage() {
  return (
    <GdsStack gap="section-gap">
      <EditorialHero
        eyebrow="Sovereign Content"
        title="Transfer the system, not the listings."
        description="The single source of truth for autonomous catalogue improvement — dual-repo process docs, timed quality jobs, and content archive-backup patterns any vertical can copy."
        actions={[
          {
            label: "Implement guide",
            href: "/implement",
            variant: "primary",
          },
          {
            label: "What's new",
            href: "/whats-new",
            variant: "secondary",
          },
        ]}
        meta={[
          { id: "gds", label: "GDS editorial" },
          { id: "vertical", label: "Vertical ref · padel-africa" },
          { id: "new", label: "Activity completeness shipped" },
        ]}
        media={
          <AccentPanel tone="blue">
            <GdsStack align="center">
              <GdsBadge label="Process SSOT" emphasis="soft" />
              <LabelText>Doctrine · Jobs · Environments</LabelText>
              <MetadataText>Live at sovereigncontent.messmass.com</MetadataText>
            </GdsStack>
          </AccentPanel>
        }
        mediaAlt="Sovereign Content process layers"
        mediaFade="soft-start"
      />

      <GdsStack>
        <SectionTitle order={2}>Where to build</SectionTitle>
        <BodyText>
          Pick the runtime that will run the jobs. Cursor and OpenClaw have working playbooks;
          local daemon and Vercel Cron are stubs until theirs land.
        </BodyText>
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="grid-gap">
          {ENVIRONMENTS.map((env) =>
            env.state === "ready" ? (
              <EditorialCard
                key={env.id}
                media={<EnvironmentArtwork name={env.name} />}
                href={env.href}
                eyebrow={env.status}
                title={env.name}
                description={env.summary}
                ctaLabel={env.cta}
                tone="cool"
                variant="standard"
              />
            ) : (
              <EditorialCard
                key={env.id}
                media={<EnvironmentArtwork name={env.name} />}
                eyebrow={env.status}
                title={env.name}
                description={env.summary}
                ctaLabel={env.cta}
                tone="muted"
                variant="standard"
              />
            ),
          )}
        </SimpleGrid>
      </GdsStack>

      <GdsStack>
        <SectionTitle order={2}>Reliability pillars</SectionTitle>
        <BodyText>
          What other agents implement end-to-end — see the canonical recommendation.
        </BodyText>
        <FeatureBand
          columns={4}
          variant="compact"
          items={[
            {
              id: "dual-repo",
              title: "Dual-repo",
              description: "Process SSOT on main; vertical engine + archive on the release branch.",
              icon: <GdsIcon icon="Compare" />,
            },
            {
              id: "mongo",
              title: "Live Mongo",
              description: "About, media, cards, and lessons stay in the data store — not git.",
              icon: <GdsIcon icon="Archive" />,
            },
            {
              id: "archive",
              title: "Archive-backup",
              description: "Dated JSON snapshots on the vertical branch after curate passes.",
              icon: <GdsIcon icon="Verify" />,
            },
            {
              id: "quality",
              title: "Quality loop",
              description: "Timed catalog:* jobs — dry-run, then write, then subscribe_timer.",
              icon: <GdsIcon icon="Launch" />,
            },
          ]}
        />
        <GdsBox>
          <Button component={Link} href="/recommendations" variant="light">
            Open agent recommendation
          </Button>
        </GdsBox>
      </GdsStack>
    </GdsStack>
  );
}
