import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceKotobaContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractCid: {
      displayName: 'ContractCid';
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
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    latestVersion: {
      displayName: 'LatestVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteCid: {
      displayName: 'SiteCid';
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
  };

  /**
   * Enables enforcement of a Kotoba S-form contract against governed document artifacts.
   */
  export interface Params {
    readonly contractCid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly latestVersion: ActionParam.PrimitiveType<'string'>;

    readonly siteCid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables enforcement of a Kotoba S-form contract against governed document artifacts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceKotobaContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceKotobaContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables enforcement of a Kotoba S-form contract against governed document artifacts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contractCid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforced]
 * @param {ActionParam.PrimitiveType<"string">} latestVersion
 * @param {ActionParam.PrimitiveType<"string">} siteCid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceKotobaContract extends ActionDefinition<enforceKotobaContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceKotobaContract';
    description: 'Enables enforcement of a Kotoba S-form contract against governed document artifacts.';
    displayName: 'Enforce Kotoba Contract';
    modifiedEntities: {
      KotobaContract: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceKotobaContract.ParamsDefinition;
    rid: 'ri.action.enforce-kotoba-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-kotoba-contract';

    signatures: enforceKotobaContract.Signatures;
  };
  apiName: 'enforceKotobaContract';
  type: 'action';
  unsanitizedApiName: 'enforce-kotoba-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceKotobaContract: enforceKotobaContract = {
  apiName: 'enforceKotobaContract',
  type: 'action',
  unsanitizedApiName: 'enforce-kotoba-contract',
  osdkMetadata: $osdkMetadata,
};
