// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { createManifest, hashManifest, type Manifest } from './manifest';


describe('Manifest Logic', () => {
    const mockFileHash = "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9";
    const mockMetadata = {
        title: "My Song",
        creator: "Alice",
        notes: "Draft 1"
    };

    it('should create a valid manifest object with timestamp', () => {
        const manifest = createManifest(mockFileHash, mockMetadata);

        expect(manifest.fileHash).toBe(mockFileHash);
        expect(manifest.metadata).toEqual(mockMetadata);
        expect(manifest.version).toBe('1.0.0');
        expect(manifest.timestamp).toBeDefined();
        // Check if timestamp is reasonable (close to now)
        const now = Date.now();
        expect(manifest.timestamp).toBeLessThanOrEqual(now);
        expect(manifest.timestamp).toBeGreaterThan(now - 5000);
    });

    it('should match the hashing logic (deterministic)', async () => {
        // Fix timestamp for deterministic test
        const manifest: Manifest = {
            version: '1.0.0',
            fileHash: mockFileHash,
            metadata: mockMetadata,
            timestamp: 1700000000000
        };

        const hash = await hashManifest(manifest);
        // We expect a SHA-256 of the canonical JSON string
        // Canonical JSON key order usually depends on stringify. 
        // We must ensure consistent ordering in implementation.

        expect(hash).toHaveLength(64); // SHA-256 hex length
    });
});
