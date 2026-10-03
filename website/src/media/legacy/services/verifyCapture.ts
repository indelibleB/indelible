/**
 * ============================================================================
 * verifyCapture — Fully client-side capture verification
 * ============================================================================
 *
 * This is the heart of the "anyone can check it, with no backend" claim.
 * Given a Sui Capture object ID, it:
 *   1. Reads the immutable Capture record straight from a Sui full node.
 *   2. Fetches the referenced blob from a Walrus aggregator.
 *   3. Recomputes SHA-256 in the browser (Web Crypto).
 *   4. Compares the recomputed hash to the hash anchored on Sui.
 *
 * No indelible server is in the path. The only trusted parties are the Sui
 * network and Walrus themselves — exactly the decentralization claim.
 *
 * HONESTY FLOOR: we prove ORIGIN + INTEGRITY only ("this exact blob was
 * captured and notarized, unaltered"). We never claim to detect a fake — a
 * fake simply has no record and returns `not_found`.
 */

import { SuiClient, getFullnodeUrl } from '@mysten/sui/client';

const env = (import.meta as any).env || {};

const SUI_RPC_URL: string = env.VITE_SUI_RPC_URL || getFullnodeUrl('testnet');
const WALRUS_AGGREGATOR_URL: string =
    env.VITE_WALRUS_AGGREGATOR_URL || 'https://aggregator.walrus-testnet.walrus.space';

const suiClient = new SuiClient({ url: SUI_RPC_URL });

export type VerificationStatus =
    | 'verified'          // Walrus blob hashes exactly to the on-chain value
    | 'tampered'          // record exists, but the bytes no longer match
    | 'blob_unavailable'  // on-chain proof exists; blob expired off Walrus
    | 'not_found'         // no Capture record for this ID
    | 'error';            // network / RPC failure

export interface CaptureRecord {
    captureId: string;
    blobId: string;
    contentHash: string;       // on-chain, hex
    recomputedHash?: string;   // recomputed from bytes, hex
    creator: string;
    timestamp: number;         // ms since epoch
    provenanceGrade: string;   // GOLD / SILVER / ...
    captureType: string;
    isSovereign: boolean;
    imageUrl?: string;         // object URL of the re-derived image (public captures only)
}

export interface VerificationResult {
    status: VerificationStatus;
    record?: CaptureRecord;
    message: string;
}

const SUI_OBJECT_ID = /^0x[a-fA-F0-9]{64}$/;

function toHex(buf: ArrayBuffer): string {
    return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
}

async function sha256Hex(bytes: ArrayBuffer): Promise<string> {
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return toHex(digest);
}

/**
 * For a PUBLIC capture the blob bytes ARE the image, so build an object URL the UI
 * can render — letting a verifier *see* the photo re-derive from Walrus. The Walrus
 * aggregator serves blobs without an image Content-Type (+ nosniff), so the browser
 * won't render the raw URL; we wrap the bytes in a typed Blob from the magic bytes.
 * Returns undefined for non-images (video, or a sovereign ciphertext).
 */
function imageObjectUrl(bytes: ArrayBuffer): string | undefined {
    const u = new Uint8Array(bytes);
    const mime =
        u[0] === 0xff && u[1] === 0xd8 ? 'image/jpeg' :
        u[0] === 0x89 && u[1] === 0x50 && u[2] === 0x4e && u[3] === 0x47 ? 'image/png' :
        u[0] === 0x47 && u[1] === 0x49 && u[2] === 0x46 ? 'image/gif' :
        '';
    return mime ? URL.createObjectURL(new Blob([bytes], { type: mime })) : undefined;
}

/** Read and shape the on-chain Capture record. Throws nothing; returns null if absent. */
async function fetchOnChainRecord(captureObjectId: string): Promise<CaptureRecord | null> {
    const obj = await suiClient.getObject({
        id: captureObjectId,
        options: { showContent: true, showType: true },
    });

    const content = obj.data?.content;
    if (!content || content.dataType !== 'moveObject') return null;
    if (!content.type?.includes('::capture::Capture')) return null;

    const f = content.fields as Record<string, any>;
    return {
        captureId: captureObjectId,
        blobId: String(f.blob_id ?? ''),
        contentHash: String(f.content_hash ?? '').toLowerCase(),
        creator: String(f.creator ?? ''),
        timestamp: Number(f.timestamp ?? 0),
        provenanceGrade: String(f.provenance_grade ?? 'UNKNOWN'),
        captureType: String(f.capture_type ?? ''),
        isSovereign: Boolean(f.is_sovereign),
    };
}

/**
 * Primary flow: re-derive the proof from Sui + Walrus with nothing local.
 * A stranger pastes a capture ID and watches the proof rebuild itself.
 */
export async function verifyCapture(captureObjectId: string): Promise<VerificationResult> {
    const id = captureObjectId.trim();
    if (!SUI_OBJECT_ID.test(id)) {
        return {
            status: 'error',
            message: 'Enter a Sui Capture object ID — a 0x-prefixed 64-character hex string.',
        };
    }

    let record: CaptureRecord | null;
    try {
        record = await fetchOnChainRecord(id);
    } catch {
        return { status: 'error', message: 'Could not reach the Sui network. Check your connection and retry.' };
    }
    if (!record) {
        return {
            status: 'not_found',
            message: 'No capture record exists on Sui for this ID. This content carries no hardware-rooted proof of origin.',
        };
    }

    let resp: Response;
    try {
        resp = await fetch(`${WALRUS_AGGREGATOR_URL}/v1/blobs/${record.blobId}`);
    } catch {
        return { status: 'error', record, message: 'Could not reach the Walrus aggregator.' };
    }

    if (resp.status === 404) {
        return {
            status: 'blob_unavailable',
            record,
            message:
                'The immutable proof is anchored on Sui, but the Walrus blob has aged out of the testnet storage window. The on-chain hash is permanent; re-upload the original to fully re-derive.',
        };
    }
    if (!resp.ok) {
        return { status: 'error', record, message: `Walrus aggregator returned ${resp.status}.` };
    }

    const bytes = await resp.arrayBuffer();
    record.recomputedHash = await sha256Hex(bytes);

    // Public capture: the blob IS the image — expose it so the UI can show the
    // re-derived photo next to the proof. (Sovereign blobs are ciphertext; skip.)
    if (!record.isSovereign) {
        record.imageUrl = imageObjectUrl(bytes);
    }

    if (record.recomputedHash === record.contentHash) {
        return {
            status: 'verified',
            record,
            message: 'Integrity verified. The blob fetched from Walrus hashes exactly to the value anchored on Sui — it is byte-for-byte the content recorded on-chain, unaltered. (Hardware-attestation verification is roadmap; the grade below is self-reported by the capture client.)',
        };
    }
    return {
        status: 'tampered',
        record,
        message: 'Integrity check failed. The bytes on Walrus do not match the hash anchored on Sui — this content has been altered or replaced.',
    };
}

/**
 * Secondary flow (RWA / insurance use case): a user holds a file and wants to
 * know whether it is the authentic capture. We hash their local file and
 * compare to the on-chain hash — no Walrus fetch needed.
 */
export async function verifyLocalFile(
    captureObjectId: string,
    file: File,
): Promise<VerificationResult> {
    const id = captureObjectId.trim();
    if (!SUI_OBJECT_ID.test(id)) {
        return { status: 'error', message: 'Enter the Sui Capture object ID this file should match.' };
    }

    let record: CaptureRecord | null;
    try {
        record = await fetchOnChainRecord(id);
    } catch {
        return { status: 'error', message: 'Could not reach the Sui network. Check your connection and retry.' };
    }
    if (!record) {
        return { status: 'not_found', message: 'No capture record exists on Sui for this ID.' };
    }

    const bytes = await file.arrayBuffer();
    record.recomputedHash = await sha256Hex(bytes);

    if (record.recomputedHash === record.contentHash) {
        return {
            status: 'verified',
            record,
            message: 'This file is the authentic capture. Its hash matches the value anchored on Sui exactly.',
        };
    }
    return {
        status: 'tampered',
        record,
        message: 'This file does NOT match the on-chain capture. It has been edited, re-encoded, or is a different image.',
    };
}

export const VERIFY_CONFIG = { SUI_RPC_URL, WALRUS_AGGREGATOR_URL };
