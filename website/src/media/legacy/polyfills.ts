// The Sui and Solana SDKs expect Node's Buffer and a `global`. Imported first by
// LegacySite, so it runs before any of them load, and only in the dev-only bundle.
import { Buffer } from 'buffer'

const w = window as unknown as { Buffer?: typeof Buffer; global?: typeof globalThis }
w.Buffer = w.Buffer ?? Buffer
w.global = w.global ?? globalThis
