<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-worlds — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-worlds-v1`
- **Display Name**: App Worlds Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appWorldsOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appWorldsOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `WasmArtifact` (PK: `entityId`) — A compiled WebAssembly binary produced from ClojureScript source, tracked with provenance and publication metadata.
- `WorldScene` (PK: `entityId`) — A declarative scene definition (EDN or CLJK) that composes appview modules and Kotoba components into a navigable virtual world.
- `AppviewModule` (PK: `entityId`) — A deployable frontend module (TypeScript or ClojureScript) rendered within a World Scene via the appview MCP component.
- `KotobaComponent` (PK: `entityId`) — A Kotoba S-form UI component registered in the Kotoba registry for rendering within appview modules.
- `BpmnProcess` (PK: `entityId`) — A Business Process Model and Notation process definition governing the lifecycle of world scenes and artifacts.
- `MigrationRecord` (PK: `entityId`) — A record tracking the state and completion of a data or schema migration within the app-worlds system.
