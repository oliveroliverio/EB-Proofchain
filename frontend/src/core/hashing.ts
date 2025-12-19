export async function computeFileHash(file: File): Promise<string> {
    const arrayBuffer = await new Response(file).arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
    return bytesToHex(hashBuffer);
}

export function bytesToHex(buffer: ArrayBuffer): string {
    const byteArray = new Uint8Array(buffer);
    return Array.from(byteArray)
        .map(byte => byte.toString(16).padStart(2, '0'))
        .join('');
}
