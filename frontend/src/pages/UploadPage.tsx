import React, { useState } from 'react';
import { FileUpload } from '../components/FileUpload';
import { createManifest, type Manifest } from '../core/manifest';

export const UploadPage: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [fileHash, setFileHash] = useState<string>("");
    const [metadata, setMetadata] = useState({
        title: "",
        creator: "",
        notes: ""
    });
    const [generatedManifest, setGeneratedManifest] = useState<Manifest | null>(null);

    const handleFileSelect = (uploadedFile: File, hash: string) => {
        setFile(uploadedFile);
        setFileHash(hash);
        // Auto-fill title with filename if empty
        if (!metadata.title) {
            setMetadata(prev => ({ ...prev, title: uploadedFile.name }));
        }
    };

    const handleMetadataChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setMetadata(prev => ({ ...prev, [name]: value }));
    };

    const handleGenerateProof = () => {
        if (!fileHash) return;
        const manifest = createManifest(fileHash, metadata);
        setGeneratedManifest(manifest);
        // TODO: In Slice 1, verify this links to "Mocked API" or "Receipt View"
    };

    return (
        <div className="container">
            <header style={{ marginBottom: '2rem' }}>
                <h1>Create New Proof</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Upload your original file to timestamp and register it.</p>
            </header>

            <div className="card">
                {!file ? (
                    <FileUpload onFileSelect={handleFileSelect} />
                ) : (
                    <div className="file-preview">
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
                            <div className="icon">🎵</div>
                            <div>
                                <strong>{file.name}</strong>
                                <div style={{ fontSize: "0.8rem", color: "var(--accent-color)", fontFamily: "monospace" }}>
                                    SHA256: {fileHash.substring(0, 16)}...
                                </div>
                            </div>
                            <button className="btn" style={{ marginLeft: "auto", background: "transparent", border: "1px solid var(--border-color)" }} onClick={() => setFile(null)}>
                                Change File
                            </button>
                        </div>

                        <h3>Metadata</h3>
                        <div className="form-group">
                            <label>Title / Work Name</label>
                            <input
                                type="text"
                                name="title"
                                value={metadata.title}
                                onChange={handleMetadataChange}
                                placeholder="e.g. My Awesome Song (Final Mix)"
                            />
                        </div>
                        <div className="form-group">
                            <label>Creator / Identity</label>
                            <input
                                type="text"
                                name="creator"
                                value={metadata.creator}
                                onChange={handleMetadataChange}
                                placeholder="e.g. Alice Doe or 0x..."
                            />
                        </div>
                        <div className="form-group">
                            <label>Notes (Optional)</label>
                            <textarea
                                name="notes"
                                value={metadata.notes}
                                onChange={handleMetadataChange}
                                rows={3}
                                placeholder="Additional context about this version..."
                            />
                        </div>

                        <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
                            <button className="btn" onClick={handleGenerateProof}>
                                Generate Proof & Register
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {generatedManifest && (
                <div className="card" style={{ borderColor: 'var(--success-color)' }}>
                    <h3 style={{ color: 'var(--success-color)' }}>Manifest Generated!</h3>
                    <pre style={{ background: '#000', padding: '1rem', borderRadius: '6px', overflowX: 'auto' }}>
                        {JSON.stringify(generatedManifest, null, 2)}
                    </pre>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Next Step: Sign this manifest and anchor it.
                    </p>
                </div>
            )}
        </div>
    );
};
