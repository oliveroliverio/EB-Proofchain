import React, { useState, useCallback } from 'react';
import { computeFileHash } from '../core/hashing';

interface FileUploadProps {
    onFileSelect: (file: File, hash: string) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback(async (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const file = e.dataTransfer.files[0];
            await processFile(file);
        }
    }, []);

    const handleInputChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            await processFile(file);
        }
    }, []);

    const processFile = async (file: File) => {
        setIsProcessing(true);
        try {
            const hash = await computeFileHash(file); // TDD-verified logic
            onFileSelect(file, hash);
        } catch (err) {
            console.error("Hashing failed", err);
            alert("Error hashing file");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div
            className={`file-upload-zone ${isDragging ? 'dragging' : ''} ${isProcessing ? 'processing' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <input
                type="file"
                id="fileInput"
                onChange={handleInputChange}
                style={{ display: 'none' }}
            />

            {isProcessing ? (
                <div className="status-text">Processing & Hashing...</div>
            ) : (
                <label htmlFor="fileInput" className="upload-label">
                    <div className="icon">📂</div>
                    <div className="text">Drag & Drop or Click to Upload</div>
                    <div className="sub-text">Calculates SHA-256 locally. No data leaves your device yet.</div>
                </label>
            )}
        </div>
    );
};
