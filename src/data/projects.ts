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
      'End-to-end encrypted relay messaging between two devices, with an interactive 3D view of the packet flow.',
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
      'Clean-room static APK inspection CLI and agent skill, benchmarked across four production Android apps.',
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
