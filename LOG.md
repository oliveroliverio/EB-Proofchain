# Dev Log

## 2025-12-19: Slice 0 & Slice 1 Implementation (Frontend Core)

### Implemented
- **Project Structure**: Initialized Monorepo-lite (, ) with Vite + React + TypeScript.
- **Core Logic (TDD)**:
  - : Browser-native SHA-256 hashing using .
  - : Deterministic Manifest creation and hashing.
- **UI Implementation**:
  - : Drag-and-drop component with instant local hashing.
  - : Integrated upload flow with metadata form.
  - : Custom Vanilla CSS design system (Dark Mode).
- **Testing**:
  - Configured  for unit testing.
  - Implemented 5 passing tests for hashing and manifest logic.

### Tech Stack Decisions
- **Frontend**: React 19, Vite, TypeScript.
- **Styling**: Vanilla CSS (no Tailwind dependency).
- **Crypto**: Native WebCrypto API (zero dependency).

### Next Steps
- **Slice 1.5**: Implement 'Check Authenticity' page.
- **Backend**: Create minimal Express server for proof anchoring.


## 2025-12-19: Slice 1.5 Implementation (Authenticity Check)

### Implemented
- **UI**: Added `AuthenticityPage` to verify file digital custody.
- **Navigation**: Updated `App.tsx` with toggle between 'Create Proof' and 'Check Authenticity'.
- **UX**: Added clear copy explaining 'Exact Hash' vs 'Audio Fingerprinting' (Digital Custody).
- **Dev Tools**: Added simulation button to preview 'Match Found' state.

### Next Steps
- **Backend**: Implement Express server to actually store and retrieve these proofs (replacing mocks).
- **Smart Contract**: Implement the on-chain anchoring.

