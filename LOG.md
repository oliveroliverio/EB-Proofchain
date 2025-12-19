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

