export type ProjectLink = {
  label: string
  href: string
  external?: boolean
}

export type ProjectMetric = {
  label: string
  value: string
}

export type ProjectTrap = {
  command: string
  detail: string
}

export type Project = {
  id: string
  title: string
  summary: string
  tags: string[]
  links: ProjectLink[]
  metrics?: ProjectMetric[]
  finding?: string
  traps?: ProjectTrap[]
}

export const projects: Project[] = [
  {
    id: 'LAB-01',
    title: 'Rex E2E Encryption POC',
    summary:
      'Working proof-of-concept demonstrating end-to-end encrypted relay messaging (Ed25519 identity keys, ephemeral X25519 ECDH, HKDF-SHA256 session derivation, AES-256-GCM authenticated encryption, and a cryptographically blind TCP relay with --tamper detection) plus an interactive Three.js 3D packet-flow visualizer.',
    tags: ['crypto', 'e2e', 'three.js'],
    links: [
      {
        label: 'Live 3D Demo',
        href: 'https://cparikh-lab.github.io/rex-e2e-poc/',
        external: true,
      },
      {
        label: 'GitHub Repo',
        href: 'https://github.com/cparikh-lab/rex-e2e-poc',
        external: true,
      },
      {
        label: 'Read Walkthrough',
        href: '/notes/how-encryption-on-rex-works',
      },
      {
        label: 'X Article',
        href: 'https://x.com/cparikh_/status/2137624016152359070',
        external: true,
      },
    ],
  },
  {
    id: 'LAB-02',
    title: 'Android APK Architecture & Evidence v2 Benchmark',
    summary:
      'Clean-room static inspection CLI, reusable agent skill, and interactive Three.js 3D APK explorer testing the 500K-star REA (morluto/rea) vs. lean CLI (leanrea) hypothesis across 4 production Android APKs (Telegram 13.4.6, Brave 1.101.68, WhatsApp 2.27.1.71, Signal 8.39.5).',
    tags: ['android', 'static-analysis', 'three.js'],
    metrics: [
      {
        label: 'Unfiltered raw CLI',
        value: '24.47 MB (538,617 lines, ~6.12M tokens)',
      },
      {
        label: 'Evidence v2 (15 records)',
        value: '28.3 KB (~7,069 tokens, 865.4x smaller than raw CLI)',
      },
      {
        label: 'Expert-filtered CLI',
        value: '12.8 KB (~3,208 tokens)',
      },
    ],
    finding:
      'Token compression is not why evidence contracts win. An expert-filtered CLI bundle is smaller than full Evidence v2. The contract adds correctness and auditability: it catches silent CLI traps, while explicit limitations[] and SHA-256 provenance make each observation reproducible and bound what an agent can conclude from it.',
    traps: [
      {
        command: 'readelf without -W',
        detail: 'truncates 720 Signal Rust JNI symbols.',
      },
      {
        command: 'unzip -l',
        detail:
          'overcounts native footprint by 4.23x on Telegram and 3.93x on Signal.',
      },
      {
        command: 'file',
        detail: 'mislabels WhatsApp Superpack libs.so as "not stripped".',
      },
    ],
    links: [
      {
        label: 'Live 3D Demo',
        href: 'https://cparikh-lab.github.io/rea-evidence-poc/',
        external: true,
      },
      {
        label: 'GitHub Repo',
        href: 'https://github.com/cparikh-lab/rea-evidence-poc',
        external: true,
      },
    ],
  },
]
