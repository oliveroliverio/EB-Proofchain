## Key use cases (UPDATED)

### UC4 — “Client verification (verify against a specific receipt)”
Client drags a delivered file into a verification page and pastes a receipt/tx hash. The app shows:
- Match/No match
- Timestamp + chain receipt
- Creator’s public key identity info

### UC5 — “Check authenticity (search: does this file already exist in the proof registry?)”  ✅ NEW
User drags-and-drops ANY audio file and clicks “Check Authenticity”.
The app:
1) computes SHA-256 hash in-browser
2) searches the proof registry (our DB index) for any proofs containing this hash
3) returns:
   - “No match found” (not in registry)
   - OR “Match found” with:
     - proof(s) that include this file hash
     - anchor chain + tx hash
     - claimed creator identity / public key
     - timestamp
     - optional: confidence label (“Exact match” only — no fuzzy audio matching in MVP)

Important: this is an “existence in registry” check, not a legal determination of authorship.


## UX (front-end dashboard) (UPDATED)

Pages:
1) Landing / Dashboard
2) “New Proof” wizard (same as before)
3) Receipt page (same as before)
4) Verify page (receipt-based verification) (same as before)

5) Check Authenticity page  ✅ NEW
- drag-and-drop file
- instant hash computation
- result view:
  - status: Found / Not Found
  - list of matching proofs (if any):
    - proofId
    - creator handle
    - manifestHash
    - chainId + txHash
    - anchored timestamp
  - actions:
    - “View proof details”
    - “Download proof receipt”


## Data model (min spend, search-friendly) ✅ NEW

We maintain a small DB index for search:
- proofs:
  - proofId (uuid)
  - manifestHash (hex)
  - signature
  - publicKey
  - chainId, txHash, anchoredAt
  - metadata (title, handle, notes)
- proof_assets:
  - proofId
  - assetType (audio_export | daw_project | source_file | stems_zip)
  - fileName
  - fileHash (sha256 hex)  <-- indexed for fast lookup
  - byteSize
  - createdAt

Design note:
- Blockchain stores only (manifestHash -> timestamp) via tx anchor.
- DB stores searchable indexes (fileHash -> proofs).
- This keeps costs low and makes “Check Authenticity” instant.

## Slices (UPDATED to include Check Authenticity)


# SLICES (sequential, TDD-driven) (UPDATED)

## Slice 1 — Upload original song + generate proof + anchor on-chain + index for search ✅ UPDATED
User story:
“As a creator, I upload my song export and receive a verifiable proof-of-creation receipt anchored to a blockchain — and searchable later.”

Front-end:
- Upload UI (single audio file)
- Metadata form
- Generate Proof
- Receipt screen + download receipt bundle

Backend (minimal):
- POST /api/anchor { manifestHash } -> { chainId, txHash, anchoredAt }
- POST /api/proofs { manifest, signature, publicKey, chainId, txHash, assets[] }
- GET /api/proofs/by-file-hash/:sha256 -> list of matching proofs   ✅ NEW

Core logic (unit-tested):
- hashing, deterministic manifest, signing, manifest hash, anchor flow
- DB indexing: write proof + (fileHash -> proofId)

TDD acceptance tests (ADD):
- After creating proof, querying by fileHash returns that proof
- Querying with unknown fileHash returns empty list
- Multiple proofs can reference same fileHash (edge case) and list returns all

## Slice 1.5 — Check Authenticity page (search-first UX) ✅ NEW
User story:
“As a user, I can upload a file and instantly see if it matches any previously-registered proofs.”

Front-end:
- file drop -> hash -> call /by-file-hash endpoint -> display results
Tests:
- UI shows “Not found” for empty results
- UI shows proof cards for matches
- Clicking a proof opens proof details

## Slice 3 — Source pack upload with Merkle root
(unchanged; extend indexing strategy)

### One more important (practical) note

This “Check Authenticity” feature will detect **exact file matches** (same bytes → same SHA-256). It will **not** detect:

* re-exports (different bitrate / dither / metadata changes)
* edits/masters
* time-stretched or clipped audio

That’s a separate “audio fingerprinting” feature (Chromaprint/AcoustID-style) that we can add later as its own slice — but keeping Slice 1 as **exact-hash matching** is the lowest friction and cheapest.
If you want, I can now rewrite your **Slice 1 “Definition of Done” + test list** so Antigravity can start implementing immediately (front-end first + minimal API + contract/mock).