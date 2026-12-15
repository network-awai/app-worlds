import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-worlds under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWorldScene = defineObject({
  apiName: "WorldScene",
  displayName: "World Scene",
  pluralDisplayName: "World Scenes",
  description: "A declarative scene definition (EDN or CLJS) that describes a virtual world environment within the app-worlds system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneName: str(),
    sceneEdnPath: str(),
    sceneCljkPath: str(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled WebAssembly binary produced from a WorldScene, along with its provenance and publication metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    provenancePath: str(),
    publicationPath: str(),
    buildTimestamp: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaComponent = defineObject({
  apiName: "KotobaComponent",
  displayName: "Kotoba Component",
  pluralDisplayName: "Kotoba Components",
  description: "A reusable UI component registered in the Kotoba registry, used to render world scenes in the appview.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    registryPath: str(),
    typeSignature: str(),
    version: str(),
    isDeprecated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppviewModule = defineObject({
  apiName: "AppviewModule",
  displayName: "Appview Module",
  pluralDisplayName: "Appview Modules",
  description: "A deployable frontend module (TypeScript or ClojureScript) that renders world scenes and Kotoba components in the browser.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    entryPoint: str(),
    buildTarget: str(),
    deployedAt: ts(),
    isDeployed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record of a data or schema migration step tracked in migration.edn for the app-worlds system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationName: str(),
    migrationEdnPath: str(),
    completedAt: ts(),
    isReversible: bool(),
    migrationOrder: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBpmnProcess = defineObject({
  apiName: "BpmnProcess",
  displayName: "BPMN Process",
  pluralDisplayName: "BPMN Processes",
  description: "A Business Process Model and Notation definition that orchestrates world scene lifecycle workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processName: str(),
    processPath: str(),
    version: str(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorldSceneProducesWasm = defineLink({
  apiName: "worldSceneProducesWasm",
  one: {
    object: objWorldScene,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "sourceScene",
      displayName: "sourceScene",
      pluralDisplayName: "sourceScene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWasmArtifactRendersIn = defineLink({
  apiName: "wasmArtifactRendersIn",
  one: {
    object: objWasmArtifact,
    metadata: {
      apiName: "renderingModules",
      displayName: "renderingModules",
      pluralDisplayName: "renderingModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewModule,
    metadata: {
      apiName: "hostModule",
      displayName: "hostModule",
      pluralDisplayName: "hostModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaComponentUsedBy = defineLink({
  apiName: "kotobaComponentUsedBy",
  one: {
    object: objKotobaComponent,
    metadata: {
      apiName: "consumingModules",
      displayName: "consumingModules",
      pluralDisplayName: "consumingModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewModule,
    metadata: {
      apiName: "providingComponent",
      displayName: "providingComponent",
      pluralDisplayName: "providingComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBpmnProcessOrchestrates = defineLink({
  apiName: "bpmnProcessOrchestrates",
  one: {
    object: objBpmnProcess,
    metadata: {
      apiName: "orchestratedScenes",
      displayName: "orchestratedScenes",
      pluralDisplayName: "orchestratedScenes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorldScene,
    metadata: {
      apiName: "orchestratingProcess",
      displayName: "orchestratingProcess",
      pluralDisplayName: "orchestratingProcess",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationRecordAffects = defineLink({
  apiName: "migrationRecordAffects",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "affectedScenes",
      displayName: "affectedScenes",
      pluralDisplayName: "affectedScenes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorldScene,
    metadata: {
      apiName: "affectingMigration",
      displayName: "affectingMigration",
      pluralDisplayName: "affectingMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishWasmArtifact = defineCreateObjectAction({
  objectType: objWasmArtifact,
  apiName: "publish-wasm-artifact",
  displayName: "Publish WASM Artifact",
  description: "Marks a WASM artifact as published and records the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    provenancePath: reqStr(),
    publicationPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateWorldScene = defineCreateObjectAction({
  objectType: objWorldScene,
  apiName: "activate-world-scene",
  displayName: "Activate World Scene",
  description: "Sets a world scene to active status, making it available for rendering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneName: reqStr(),
    sceneEdnPath: reqStr(),
    sceneCljkPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaComponent = defineCreateObjectAction({
  objectType: objKotobaComponent,
  apiName: "register-kotoba-component",
  displayName: "Register Kotoba Component",
  description: "Registers a new Kotoba UI component in the registry with its type signature.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    registryPath: reqStr(),
    typeSignature: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployAppviewModule = defineCreateObjectAction({
  objectType: objAppviewModule,
  apiName: "deploy-appview-module",
  displayName: "Deploy Appview Module",
  description: "Marks an appview module as deployed and records the deployment timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    entryPoint: reqStr(),
    buildTarget: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "complete-migration",
  displayName: "Complete Migration",
  description: "Records the completion of a migration step and stamps the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationName: reqStr(),
    migrationEdnPath: reqStr(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateKotobaComponent = defineCreateObjectAction({
  objectType: objKotobaComponent,
  apiName: "deprecate-kotoba-component",
  displayName: "Deprecate Kotoba Component",
  description: "Flags a Kotoba component as deprecated to prevent new usage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    registryPath: reqStr(),
    typeSignature: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
