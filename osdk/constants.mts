export const REPO_FULL_NAME = "network-awai/app-worlds" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-worlds-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appworlds" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppWorlds" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Worlds Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing AIUEOS world scenes, their WASM artifacts, and the Kotoba component registry that powers the app-worlds dapp ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-worlds-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorldScene": "entityId",
  "WasmArtifact": "entityId",
  "KotobaComponent": "entityId",
  "AppviewModule": "entityId",
  "MigrationRecord": "entityId",
  "BpmnProcess": "entityId"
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
  "register-kotoba-component": {
    "objectType": "KotobaComponent",
    "primaryKey": "entityId"
  },
  "deploy-appview-module": {
    "objectType": "AppviewModule",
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
