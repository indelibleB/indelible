import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Search, Upload, CheckCircle2, AlertTriangle, ExternalLink, Sparkles, Clock, FileWarning } from 'lucide-react';
import Navigation from '../components/Navigation';
import { verifyCapture, verifyLocalFile, type VerificationResult } from '../services/verifyCapture';

const SUI_EXPLORER = 'https://suiscan.xyz/testnet';
const WALRUS_AGGREGATOR = 'https://aggregator.walrus-testnet.walrus.space';

function shorten(s: string, head = 8, tail = 6): string {
    if (!s || s.length <= head + tail + 1) return s;
    return `${s.slice(0, head)}…${s.slice(-tail)}`;
}

export default function Verify() {
    const [searchParams] = useSearchParams();
    const urlId = searchParams.get('id');
    const [captureId, setCaptureId] = useState(urlId || '');
    const [isVerifying, setIsVerifying] = useState(false);
    const [result, setResult] = useState<VerificationResult | null>(null);
    const [error, setError] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (urlId) setCaptureId(urlId);
    }, [urlId]);

    // Revoke the re-derived image's object URL when the result changes or unmounts.
    useEffect(() => {
        const url = result?.record?.imageUrl;
        return () => { if (url) URL.revokeObjectURL(url); };
    }, [result]);

    const run = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        setError('');
        const id = captureId.trim();
        if (!id) return;
        if (!/^0x[a-fA-F0-9]{64}$/.test(id)) {
            setError('Capture ID must be a 0x-prefixed 64-character hex (the Sui Capture object ID).');
            setResult(null);
            return;
        }

        setIsVerifying(true);
        setResult(null);
        try {
            const res = file ? await verifyLocalFile(id, file) : await verifyCapture(id);
            setResult(res);
        } catch {
            setResult({ status: 'error', message: 'Unexpected error during verification.' });
        } finally {
            setIsVerifying(false);
        }
    };

    const ok = result?.status === 'verified';
    const rec = result?.record;

    // Visual treatment per real status
    const tone =
        result?.status === 'verified' ? 'emerald' :
        result?.status === 'blob_unavailable' ? 'amber' :
        result?.status === 'not_found' ? 'zinc' :
        'red';

    const toneRing: Record<string, string> = {
        emerald: 'bg-emerald-500/10 border-emerald-500/30',
        amber: 'bg-amber-500/10 border-amber-500/30',
        zinc: 'bg-zinc-500/10 border-zinc-600/40',
        red: 'bg-red-500/10 border-red-500/30',
    };
    const toneText: Record<string, string> = {
        emerald: 'text-emerald-400', amber: 'text-amber-400', zinc: 'text-zinc-300', red: 'text-red-500',
    };

    const headline: Record<string, string> = {
        verified: 'Integrity Verified',
        tampered: 'Integrity Check Failed',
        blob_unavailable: 'Proof Anchored — Blob Expired',
        not_found: 'No Proof Found',
        error: 'Verification Error',
    };

    return (
        <div className="min-h-screen bg-black text-white relative flex flex-col">
            <Navigation />

            <div className="fixed inset-0 pointer-events-none opacity-20">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/10 blur-[150px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 blur-[150px] rounded-full" />
            </div>

            <main className="flex-1 container mx-auto px-6 pt-32 pb-20 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6">
                        <Shield className="w-3 h-3" />
                        Client-Side Verification — No Backend
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">
                        VERIFY <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">CAPTURE ORIGIN</span>
                    </h1>
                    <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-medium">
                        Paste a capture ID and watch the proof re-derive itself — read straight from Sui, fetched from Walrus,
                        and re-hashed in your browser. For real-world assets, insurance evidence, and any image whose
                        origin must be provable.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Search by ID */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 backdrop-blur-xl flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-emerald-500/20 rounded-lg">
                                    <Search className="w-6 h-6 text-emerald-400" />
                                </div>
                                <h2 className="text-2xl font-bold">Re-derive from Sui + Walrus</h2>
                            </div>
                            <form onSubmit={run} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Sui Capture Object ID</label>
                                    <input
                                        type="text"
                                        placeholder="0x…"
                                        className={`w-full bg-black border ${error ? 'border-red-500' : 'border-zinc-700'} rounded-xl p-4 text-emerald-400 font-mono text-sm placeholder-zinc-700 focus:outline-none focus:border-emerald-500 transition-all`}
                                        value={captureId}
                                        onChange={(e) => { setCaptureId(e.target.value); setError(''); }}
                                    />
                                    {error && <p className="text-red-500 text-xs mt-2 font-medium">{error}</p>}
                                    {file && (
                                        <p className="text-amber-400 text-xs mt-2 font-medium">
                                            Comparing against your local file: {file.name} — clear it to re-derive from Walrus instead.
                                        </p>
                                    )}
                                </div>
                                <button
                                    type="submit"
                                    disabled={isVerifying || !captureId}
                                    className="w-full py-4 bg-emerald-500 text-black font-extrabold rounded-xl hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    {isVerifying ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                            {file ? 'Hashing your file…' : 'Fetching from Walrus & re-hashing…'}
                                        </>
                                    ) : (
                                        <>Verify Integrity<Shield className="w-5 h-5" /></>
                                    )}
                                </button>
                            </form>
                        </div>
                        <p className="text-xs text-zinc-500 mt-8 italic">
                            Reads the Capture object from a Sui full node, fetches the blob from a Walrus aggregator,
                            and recomputes SHA-256 locally. No indelible server is involved.
                        </p>
                    </motion.div>

                    {/* Optional: check your own copy */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 backdrop-blur-xl border-dashed hover:border-emerald-500/30 transition-all group flex flex-col items-center justify-center text-center cursor-pointer"
                    >
                        <input
                            ref={fileInputRef}
                            type="file"
                            className="hidden"
                            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                        />
                        <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mb-6 group-hover:bg-emerald-500/10 transition-colors">
                            <Upload className="w-8 h-8 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Check a File You Hold</h2>
                        <p className="text-zinc-400 mb-8 max-w-[260px]">
                            {file
                                ? `Selected: ${file.name}. Enter the capture ID and verify — we hash this file and compare to the on-chain record.`
                                : 'Have the photo already? Drop it here, enter its capture ID, and we confirm whether it is the authentic, unaltered capture.'}
                        </p>
                        <div className="px-6 py-2 bg-zinc-800 text-zinc-400 rounded-full text-sm font-bold group-hover:bg-zinc-700 transition-colors">
                            {file ? 'Change File' : 'Select File'}
                        </div>
                    </motion.div>
                </div>

                {/* Results */}
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`mt-12 max-w-5xl mx-auto rounded-2xl border p-8 ${toneRing[tone]}`}
                    >
                        <div className="flex flex-col md:flex-row items-start gap-8">
                            <div className={`w-20 h-20 rounded-full flex items-center justify-center shrink-0 ${toneRing[tone]}`}>
                                {ok ? <CheckCircle2 className="w-10 h-10 text-emerald-400" /> :
                                    result.status === 'blob_unavailable' ? <Clock className="w-10 h-10 text-amber-400" /> :
                                    result.status === 'not_found' ? <FileWarning className="w-10 h-10 text-zinc-300" /> :
                                    <AlertTriangle className="w-10 h-10 text-red-500" />}
                            </div>
                            <div className="flex-1">
                                <h3 className={`text-2xl font-bold mb-2 ${toneText[tone]}`}>{headline[result.status]}</h3>
                                <p className="text-zinc-400 text-sm mb-6 max-w-2xl">{result.message}</p>

                                {rec?.imageUrl && (
                                    <div className="mb-5">
                                        <img
                                            src={rec.imageUrl}
                                            alt="Capture re-derived from Walrus"
                                            className="rounded-xl border border-zinc-700 max-h-72 w-auto object-contain bg-black/40"
                                        />
                                        <p className="text-[11px] text-zinc-500 mt-2 italic max-w-2xl">
                                            ↑ The actual photo, re-derived from the Walrus blob in your browser — and these exact bytes hash to the value anchored on Sui.
                                        </p>
                                    </div>
                                )}

                                {rec && (
                                    <div className="grid sm:grid-cols-2 gap-3 mb-4">
                                        <Field label="Provenance Grade" value={rec.provenanceGrade} mono={false} icon={<Sparkles className="w-4 h-4 text-purple-400" />} />
                                        <Field label="Creator" value={shorten(rec.creator)} />
                                        <Field label="Captured" value={rec.timestamp ? new Date(rec.timestamp).toLocaleString() : '—'} mono={false} />
                                        <Field label="Mode" value={rec.isSovereign ? 'Sovereign (encrypted)' : 'Public'} mono={false} />
                                    </div>
                                )}

                                {rec && (
                                    <p className="text-[11px] text-zinc-500 italic mb-4 max-w-2xl">
                                        What's proven here: the bytes on Walrus match the hash anchored on Sui (content integrity).
                                        The provenance grade is self-reported by the capture client — on-chain hardware-attestation
                                        verification is on our roadmap, not yet enforced.
                                    </p>
                                )}

                                {rec && (rec.recomputedHash || rec.contentHash) && (
                                    <div className="space-y-2 mb-4">
                                        <HashRow label="On-chain hash (Sui)" value={rec.contentHash} />
                                        {rec.recomputedHash && (
                                            <HashRow
                                                label={file ? 'Your file hash' : 'Recomputed (Walrus blob)'}
                                                value={rec.recomputedHash}
                                                match={rec.recomputedHash === rec.contentHash}
                                            />
                                        )}
                                    </div>
                                )}

                                {rec && (
                                    <div className="flex flex-wrap gap-3 mt-4">
                                        <a
                                            href={`${SUI_EXPLORER}/object/${rec.captureId}`}
                                            target="_blank" rel="noreferrer"
                                            className="px-4 py-2 bg-black/40 rounded-lg border border-zinc-800 flex items-center gap-2 hover:border-emerald-500/40 transition-colors"
                                        >
                                            <ExternalLink className="w-4 h-4 text-emerald-400" />
                                            <span className="text-xs font-mono">Sui object</span>
                                        </a>
                                        {rec.blobId && (
                                            <a
                                                href={`${WALRUS_AGGREGATOR}/v1/blobs/${rec.blobId}`}
                                                target="_blank" rel="noreferrer"
                                                className="px-4 py-2 bg-black/40 rounded-lg border border-zinc-800 flex items-center gap-2 hover:border-emerald-500/40 transition-colors"
                                            >
                                                <ExternalLink className="w-4 h-4 text-cyan-400" />
                                                <span className="text-xs font-mono">Walrus blob</span>
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </main>
        </div>
    );
}

function Field({ label, value, mono = true, icon }: { label: string; value: string; mono?: boolean; icon?: React.ReactNode }) {
    return (
        <div className="px-4 py-2 bg-black/40 rounded-lg border border-zinc-800 flex items-center gap-2">
            {icon}
            <span className="text-xs text-zinc-500 uppercase tracking-wider">{label}:</span>
            <span className={`text-xs ${mono ? 'font-mono' : 'font-semibold'} text-zinc-200`}>{value}</span>
        </div>
    );
}

function HashRow({ label, value, match }: { label: string; value: string; match?: boolean }) {
    const color = match === undefined ? 'text-zinc-300' : match ? 'text-emerald-400' : 'text-red-400';
    return (
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider w-44 shrink-0">{label}</span>
            <span className={`text-[11px] font-mono break-all ${color}`}>{value || '—'}</span>
        </div>
    );
}
