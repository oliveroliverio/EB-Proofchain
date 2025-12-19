import React, { useState } from 'react';
import { FileUpload } from '../components/FileUpload';

// Mock DB for "Authentic" hashes to test with (replace with your file's hash if you want to test clear match)
const MOCK_REGISTRY_DB: Record<string, { title: string, creator: string, timestamp: number, version: string }> = {
    "a3f8": { // Partial hash for demo (in real app, use full hash key)
        title: "Demo Track A",
        creator: "Alice",
        timestamp: 1700000000000,
        version: "v1.0"
    }
};

export const AuthenticityPage: React.FC = () => {
    const [fileHash, setFileHash] = useState<string>("");
    const [lookupResult, setLookupResult] = useState<'MATCH' | 'NO_MATCH' | null>(null);
    const [mockData, setMockData] = useState<any>(null);

    const handleFileSelect = (file: File, hash: string) => {
        setFileHash(hash);

        // Mock Lookup Logic
        // In real app: GET /api/proofs/by-hash/:hash
        console.log("Checking Registry for Hash:", hash);

        // Simulating a "Find" for demonstration if hash matches our fake DB or just demonstrating the UI flow
        // For now, let's just show "NO_MATCH" by default unless we specifically hardcode a success case, 
        // OR we can simulate a match for ANY upload just to show the UI state if the user clicks a "Simulate Match" button.

        setLookupResult('NO_MATCH');
    };

    // Helper to simulate a successful find for the user to see the UI
    const simulateMatch = () => {
        setLookupResult('MATCH');
        setMockData({
            title: "Sunshine Vibes (Master)",
            creator: "0x71C...9A2",
            timestamp: Date.now() - 86400000, // 1 day ago
            txHash: "0x1234...abcd"
        });
    };

    return (
        <div className="container">
            <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1 style={{ marginBottom: '0.5rem' }}>Check Authenticity</h1>
                <p style={{ color: 'var(--text-secondary)' }}>
                    Verify if a file is registered in the Proofchain registry.
                </p>
            </header>

            <div className="card">
                <FileUpload onFileSelect={handleFileSelect} />

                {fileHash && (
                    <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontFamily: 'monospace', marginBottom: '1rem' }}>
                            Calculated Fingerprint: {fileHash.substring(0, 24)}...
                        </div>

                        {/* Dev Tool for User Satisfaction Testing */}
                        <div style={{ marginBottom: '1rem' }}>
                            <button onClick={simulateMatch} style={{ background: 'none', border: '1px dashed var(--text-secondary)', color: 'var(--text-secondary)', cursor: 'pointer', padding: '0.5rem', fontSize: '0.8rem' }}>
                                (Dev: Click to Simulate "Match Found")
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {lookupResult === 'NO_MATCH' && (
                <div className="card" style={{ borderLeft: '4px solid #f43f5e' }}>
                    <h2 style={{ color: '#f43f5e', marginTop: 0 }}>No Exact Match Found</h2>
                    <p>
                        This specific file has not been registered.
                    </p>
                    <div style={{ background: 'rgba(244, 63, 94, 0.1)', padding: '1rem', borderRadius: '6px', marginTop: '1rem' }}>
                        <strong>Note on Digital Custody:</strong><br />
                        This check verifies <em>exact digital correspondence</em> (SHA-256).
                        Re-saved, re-encoded, or edited versions will result in a different fingerprint.
                        <br /><br />
                        <em>Acoustic Fingerprinting (fuzzy matching) is coming in v2.</em>
                    </div>
                </div>
            )}

            {lookupResult === 'MATCH' && mockData && (
                <div className="card" style={{ borderLeft: '4px solid var(--success-color)' }}>
                    <h2 style={{ color: 'var(--success-color)', marginTop: 0 }}>✓ Verified Authentic</h2>
                    <p>This file matches a registered proof.</p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                        <div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Registered Title</div>
                            <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{mockData.title}</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Creator</div>
                            <div>{mockData.creator}</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Registration Time</div>
                            <div>{new Date(mockData.timestamp).toLocaleString()}</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Blockchain Anchor</div>
                            <a href="#" style={{ color: 'var(--accent-color)' }}>{mockData.txHash}</a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
