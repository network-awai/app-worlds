export const REPO_FULL_NAME = "network-awai/app-worlds" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-worlds-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appworldsontology" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppWorlds" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Worlds Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the network-awai/app-worlds system, modelling WASM artifacts, world scenes, appview modules, Kotoba components, BPMN processes, and migration records with Palantir OSDK actions a" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "appWorldsOntologyToRepositoryAnchor",
    "fromObject": "WasmArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "appWorldsOntologyToCanonicalParent",
    "fromObject": "WasmArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/app-worlds-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WasmArtifact": "entityId",
  "WorldScene": "entityId",
  "AppviewModule": "entityId",
  "KotobaComponent": "entityId",
  "BpmnProcess": "entityId",
  "MigrationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-wasm-artifact": {
    "objectType": "WasmArtifact",
    "primaryKey": "entityId"
  },
  "activate-world-scene": {
    "objectType": "WorldScene",
    "primaryKey": "entityId"
  },
  "deploy-appview-module": {
    "objectType": "AppviewModule",
    "primaryKey": "entityId"
  },
  "register-kotoba-component": {
    "objectType": "KotobaComponent",
    "primaryKey": "entityId"
  },
  "complete-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "deprecate-kotoba-component": {
    "objectType": "KotobaComponent",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
