export interface Manifest {
    version: string;
    fileHash: string;
    timestamp: number;
    metadata: {
        title: string;
        creator: string;
        notes: string;
    };
}

import { bytesToHex } from "./hashing";

export function createManifest(fileHash: string, metadata: Manifest['metadata']): Manifest {
    return {
        version: "1.0.0",
        fileHash,
        timestamp: Date.now(),
        metadata
    };
}

export async function hashManifest(manifest: Manifest): Promise<string> {
    // Deterministic stringify: sort keys
    const canonicalString = JSON.stringify(manifest, Object.keys(manifest).sort());
    const buffer = new TextEncoder().encode(canonicalString);
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    return bytesToHex(hashBuffer);
}

