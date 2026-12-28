export type ArticleLink = {
  label: string
  href: string
}

export type Article = {
  slug: string
  title: string
  date: string
  kind: 'article' | 'note'
  summary: string
  href?: string
  body?: string
  callout?: ArticleLink[]
}

export const articles: Article[] = [
  {
    slug: 'how-encryption-on-rex-works',
    title: 'How Encryption on Rex Works',
    date: '2026-12-28',
    kind: 'article',
    summary:
      'A concise walkthrough of the Rex E2E encryption POC: identity keys, ephemeral handshake, session derivation, authenticated encryption, and tamper detection.',
    callout: [
      { label: 'Live 3D Demo', href: 'https://cparikh-lab.github.io/rex-e2e-poc/' },
      { label: 'GitHub POC', href: 'https://github.com/cparikh-lab/rex-e2e-poc' },
      {
        label: 'X Article',
        href: 'https://x.com/cparikh_/status/2137624016152359070',
      },
    ],
    body: `Rex is a working proof-of-concept for end-to-end encrypted relay messaging. Two devices exchange messages through a TCP relay that forwards bytes and cannot read them. The live demo visualizes that packet flow in 3D; this note is the protocol underneath.

## 1. Device identity keys (Ed25519)

Each device generates a long-term Ed25519 keypair. The public key is the device identity. Handshake messages are signed with the matching private key so a peer can bind a session to that identity and reject impersonation. Identity keys authenticate the devices. They are not the keys that encrypt message payloads.

## 2. Ephemeral X25519 ECDH handshake and forward secrecy

For each session, both sides generate fresh X25519 keypairs and exchange the ephemeral public keys. X25519 ECDH produces a shared secret that neither the relay nor a passive observer can compute from the public values alone.

The ephemeral private keys are discarded when the session ends. Compromise of a long-term Ed25519 identity key later does not recover past session secrets. That is forward secrecy: yesterday's traffic stays closed even if today's identity key leaks.

## 3. HKDF-SHA256 session key derivation

The ECDH shared secret is not used directly as an AES key. HKDF-SHA256 extracts entropy from that secret and expands it into a 256-bit session key, bound to this protocol with a context string. Derivation keeps the raw Diffie-Hellman output out of the cipher and gives both peers the same symmetric key without sending it on the wire.

## 4. AES-256-GCM authenticated encryption

Message payloads are encrypted with AES-256-GCM. GCM provides confidentiality and an authentication tag over the ciphertext. The TCP relay is cryptographically blind: it sees packet timing, lengths, and opaque ciphertext. It does not see plaintext, session keys, or identity private keys.

## 5. Tamper detection

GCM verifies the authentication tag before a packet is accepted. Flip any byte of the ciphertext, nonce, or associated data and verification fails; the packet is dropped. The POC relay can be started with \`--tamper\` to demonstrate this: a modified packet does not decrypt, and the receiver reports the failure instead of emitting corrupted plaintext.

## What the relay can and cannot see

The relay can route packets. It cannot read messages, forge a valid GCM tag without the session key, or silently rewrite a packet. End-to-end encryption here means the endpoints hold the keys; the middle only moves bytes.`,
  },
  {
    slug: 'running-codex-with-deepseek-v4-1-flash-1214',
    title: 'Running Codex with DeepSeek V4.1 Flash 1214',
    date: '2026-12-28',
    kind: 'note',
    summary:
      'Separating harness (Codex) from model (DeepSeek V4.1 Flash 1214) via OpenRouter. Parallel tool calls, a Terminal-Bench 4.1 jump from 39.2 to 61.1, and MIT open weights made the swap straightforward.',
    href: 'https://x.com/cparikh_/status/2137599450394546196',
  },
  {
    slug: 'migrating-to-rex',
    title: 'Migrating to Rex',
    date: '2026-12-28',
    kind: 'note',
    summary:
      'Moved from Ghostty to Rex: libghostty, persistent sessions without tmux, native coding-agent status, and an encrypted iOS app that reaches the laptop even over work VPN.',
    href: 'https://x.com/cparikh_/status/2137593976458743980',
  },
]

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug)
}
