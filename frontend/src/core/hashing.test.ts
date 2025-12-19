// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { computeFileHash, bytesToHex } from './hashing';

describe('Hashing Logic', () => {
    it('should compute the correct SHA-256 hash for a simple string/file', async () => {
        // Create a dummy file with known content "hello world"
        // SHA-256("hello world") = b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9
        const content = "hello world";
        const file = new File([content], "hello.txt", { type: "text/plain" });

        const hash = await computeFileHash(file);
        const expectedHash = "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9";

        expect(hash).toBe(expectedHash);
    });

    it('should convert bytes to hex correctly', () => {
        const buffer = new Uint8Array([0, 255, 16, 128]).buffer;
        // 00 ff 10 80
        expect(bytesToHex(buffer)).toBe("00ff1080");
    });
});
