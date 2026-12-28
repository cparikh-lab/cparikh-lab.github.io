export type ProjectLink = {
  label: string
  href: string
  external?: boolean
}

export type Project = {
  id: string
  title: string
  summary: string
  tags: string[]
  links: ProjectLink[]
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
]
