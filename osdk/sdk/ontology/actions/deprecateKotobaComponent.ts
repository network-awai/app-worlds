import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deprecateKotobaComponent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentName: {
      displayName: 'ComponentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDeprecated: {
      displayName: 'IsDeprecated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registryPath: {
      displayName: 'RegistryPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    typeSignature: {
      displayName: 'TypeSignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    version: {
      displayName: 'Version';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Flags a Kotoba component as deprecated to prevent new usage.
   */
  export interface Params {
    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeprecated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registryPath: ActionParam.PrimitiveType<'string'>;

    readonly typeSignature: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly version?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a Kotoba component as deprecated to prevent new usage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deprecateKotobaComponent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deprecateKotobaComponent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a Kotoba component as deprecated to prevent new usage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeprecated]
 * @param {ActionParam.PrimitiveType<"string">} registryPath
 * @param {ActionParam.PrimitiveType<"string">} typeSignature
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [version]
 */
export interface deprecateKotobaComponent extends ActionDefinition<deprecateKotobaComponent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deprecateKotobaComponent';
    description: 'Flags a Kotoba component as deprecated to prevent new usage.';
    displayName: 'Deprecate Kotoba Component';
    modifiedEntities: {
      KotobaComponent: {
        created: true;
        modified: false;
      };
    };
    parameters: deprecateKotobaComponent.ParamsDefinition;
    rid: 'ri.action.deprecate-kotoba-component';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deprecate-kotoba-component';

    signatures: deprecateKotobaComponent.Signatures;
  };
  apiName: 'deprecateKotobaComponent';
  type: 'action';
  unsanitizedApiName: 'deprecate-kotoba-component';
  osdkMetadata: typeof $osdkMetadata;
}

export const deprecateKotobaComponent: deprecateKotobaComponent = {
  apiName: 'deprecateKotobaComponent',
  type: 'action',
  unsanitizedApiName: 'deprecate-kotoba-component',
  osdkMetadata: $osdkMetadata,
};
