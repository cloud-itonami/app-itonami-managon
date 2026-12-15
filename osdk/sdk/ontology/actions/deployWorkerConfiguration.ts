import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployWorkerConfiguration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetsDirectory: {
      displayName: 'AssetsDirectory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    compatibilityDate: {
      displayName: 'CompatibilityDate';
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
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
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
    isServingAssets: {
      displayName: 'IsServingAssets';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Deploys or updates a Cloudflare Worker configuration for Managon asset serving.
   */
  export interface Params {
    readonly assetsDirectory: ActionParam.PrimitiveType<'string'>;

    readonly compatibilityDate: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isServingAssets?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploys or updates a Cloudflare Worker configuration for Managon asset serving.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployWorkerConfiguration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployWorkerConfiguration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploys or updates a Cloudflare Worker configuration for Managon asset serving.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetsDirectory
 * @param {ActionParam.PrimitiveType<"string">} compatibilityDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isServingAssets]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface deployWorkerConfiguration extends ActionDefinition<deployWorkerConfiguration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployWorkerConfiguration';
    description: 'Deploys or updates a Cloudflare Worker configuration for Managon asset serving.';
    displayName: 'Deploy Worker Configuration';
    modifiedEntities: {
      WorkerDeployment: {
        created: true;
        modified: false;
      };
    };
    parameters: deployWorkerConfiguration.ParamsDefinition;
    rid: 'ri.action.deploy-worker-configuration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-worker-configuration';

    signatures: deployWorkerConfiguration.Signatures;
  };
  apiName: 'deployWorkerConfiguration';
  type: 'action';
  unsanitizedApiName: 'deploy-worker-configuration';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployWorkerConfiguration: deployWorkerConfiguration = {
  apiName: 'deployWorkerConfiguration',
  type: 'action',
  unsanitizedApiName: 'deploy-worker-configuration',
  osdkMetadata: $osdkMetadata,
};
