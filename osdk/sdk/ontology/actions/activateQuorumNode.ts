import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateQuorumNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consensusWeight: {
      displayName: 'ConsensusWeight';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeName: {
      displayName: 'NodeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Activates a quorum node, setting its active flag to true and recording the current timestamp as the last heartbeat. Requires the node to be in an inactive state.
   */
  export interface Params {
    readonly active: ActionParam.PrimitiveType<'boolean'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly consensusWeight?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastHeartbeat?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly siteCid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a quorum node, setting its active flag to true and recording the current timestamp as the last heartbeat. Requires the node to be in an inactive state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateQuorumNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateQuorumNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a quorum node, setting its active flag to true and recording the current timestamp as the last heartbeat. Requires the node to be in an inactive state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} active
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [consensusWeight]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeat]
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} siteCid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateQuorumNode extends ActionDefinition<activateQuorumNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateQuorumNode';
    description: 'Activates a quorum node, setting its active flag to true and recording the current timestamp as the last heartbeat. Requires the node to be in an inactive state.';
    displayName: 'Activate Quorum Node';
    modifiedEntities: {
      QuorumNode: {
        created: true;
        modified: false;
      };
    };
    parameters: activateQuorumNode.ParamsDefinition;
    rid: 'ri.action.activate-quorum-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-quorum-node';

    signatures: activateQuorumNode.Signatures;
  };
  apiName: 'activateQuorumNode';
  type: 'action';
  unsanitizedApiName: 'activate-quorum-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateQuorumNode: activateQuorumNode = {
  apiName: 'activateQuorumNode',
  type: 'action',
  unsanitizedApiName: 'activate-quorum-node',
  osdkMetadata: $osdkMetadata,
};
