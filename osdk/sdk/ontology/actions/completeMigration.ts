import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeMigration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isReversible: {
      displayName: 'IsReversible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    migrationEdnPath: {
      displayName: 'MigrationEdnPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    migrationName: {
      displayName: 'MigrationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    migrationOrder: {
      displayName: 'MigrationOrder';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
  };

  /**
   * Records the completion of a migration step and stamps the completion timestamp.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly migrationEdnPath: ActionParam.PrimitiveType<'string'>;

    readonly migrationName: ActionParam.PrimitiveType<'string'>;

    readonly migrationOrder?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the completion of a migration step and stamps the completion timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeMigration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeMigration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the completion of a migration step and stamps the completion timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReversible]
 * @param {ActionParam.PrimitiveType<"string">} migrationEdnPath
 * @param {ActionParam.PrimitiveType<"string">} migrationName
 * @param {ActionParam.PrimitiveType<"integer">} [migrationOrder]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeMigration extends ActionDefinition<completeMigration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeMigration';
    description: 'Records the completion of a migration step and stamps the completion timestamp.';
    displayName: 'Complete Migration';
    modifiedEntities: {
      MigrationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: completeMigration.ParamsDefinition;
    rid: 'ri.action.complete-migration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-migration';

    signatures: completeMigration.Signatures;
  };
  apiName: 'completeMigration';
  type: 'action';
  unsanitizedApiName: 'complete-migration';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeMigration: completeMigration = {
  apiName: 'completeMigration',
  type: 'action',
  unsanitizedApiName: 'complete-migration',
  osdkMetadata: $osdkMetadata,
};
