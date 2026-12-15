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
  description: "Common governed interface for cloud-itonami/app-itonami-managon under ADR-2608130100 and ADR-0093.",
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

export const objManagonDocument = defineObject({
  apiName: "ManagonDocument",
  displayName: "Managon Document",
  pluralDisplayName: "Managon Documents",
  description: "A Kotoba S-form document artifact published to IPFS and anchored via IPNS.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kotobaAppId: str(),
    documentKind: str(),
    embedUrl: str(),
    publishedAt: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuorumNode = defineObject({
  apiName: "QuorumNode",
  displayName: "Quorum Node",
  pluralDisplayName: "Quorum Nodes",
  description: "An individual IPFS node participating in the Managon quorum for content anchoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    ipnsKey: str(),
    joinTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaContract = defineObject({
  apiName: "KotobaContract",
  displayName: "Kotoba Contract",
  pluralDisplayName: "Kotoba Contracts",
  description: "A Kotoba S-form contract specification governing document lifecycle and access.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractCid: str(),
    siteCid: str(),
    latestVersion: str(),
    isEnforced: bool(),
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
  description: "A record of a data or infrastructure migration event within the Managon system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationType: str(),
    sourceSystem: str(),
    targetSystem: str(),
    executedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerDeployment = defineObject({
  apiName: "WorkerDeployment",
  displayName: "Worker Deployment",
  pluralDisplayName: "Worker Deployments",
  description: "A Cloudflare Worker deployment configuration for serving Managon assets and endpoints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    compatibilityDate: str(),
    assetsDirectory: str(),
    deployedAt: ts(),
    isServingAssets: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDocumentAnchoredByQuorum = defineLink({
  apiName: "documentAnchoredByQuorum",
  one: {
    object: objManagonDocument,
    metadata: {
      apiName: "anchoringNodes",
      displayName: "anchoringNodes",
      pluralDisplayName: "anchoringNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuorumNode,
    metadata: {
      apiName: "anchoredDocuments",
      displayName: "anchoredDocuments",
      pluralDisplayName: "anchoredDocuments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractGovernsDocument = defineLink({
  apiName: "contractGovernsDocument",
  one: {
    object: objKotobaContract,
    metadata: {
      apiName: "governedDocuments",
      displayName: "governedDocuments",
      pluralDisplayName: "governedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManagonDocument,
    metadata: {
      apiName: "governingContract",
      displayName: "governingContract",
      pluralDisplayName: "governingContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationAffectsDeployment = defineLink({
  apiName: "migrationAffectsDeployment",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "affectedDeployments",
      displayName: "affectedDeployments",
      pluralDisplayName: "affectedDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "sourceMigration",
      displayName: "sourceMigration",
      pluralDisplayName: "sourceMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQuorumNodeSignedContract = defineLink({
  apiName: "quorumNodeSignedContract",
  one: {
    object: objQuorumNode,
    metadata: {
      apiName: "signedContracts",
      displayName: "signedContracts",
      pluralDisplayName: "signedContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaContract,
    metadata: {
      apiName: "signingNodes",
      displayName: "signingNodes",
      pluralDisplayName: "signingNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentHostsDocument = defineLink({
  apiName: "deploymentHostsDocument",
  one: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "hostedDocuments",
      displayName: "hostedDocuments",
      pluralDisplayName: "hostedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManagonDocument,
    metadata: {
      apiName: "hostingDeployment",
      displayName: "hostingDeployment",
      pluralDisplayName: "hostingDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishManagonDocument = defineCreateObjectAction({
  objectType: objManagonDocument,
  apiName: "publish-managon-document",
  displayName: "Publish Managon Document",
  description: "Publishes a Managon document artifact to IPFS and anchors it via IPNS through the active quorum.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kotobaAppId: reqStr(),
    documentKind: reqStr(),
    embedUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateQuorumNode = defineCreateObjectAction({
  objectType: objQuorumNode,
  apiName: "activate-quorum-node",
  displayName: "Activate Quorum Node",
  description: "Activates a quorum node for participation in document anchoring and contract signing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    ipnsKey: reqStr(),
    joinTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceKotobaContract = defineCreateObjectAction({
  objectType: objKotobaContract,
  apiName: "enforce-kotoba-contract",
  displayName: "Enforce Kotoba Contract",
  description: "Enables enforcement of a Kotoba S-form contract against governed document artifacts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractCid: reqStr(),
    siteCid: reqStr(),
    latestVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyMigrationRecord = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "verify-migration-record",
  displayName: "Verify Migration Record",
  description: "Marks a migration record as verified after post-execution validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationType: reqStr(),
    sourceSystem: reqStr(),
    targetSystem: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployWorkerConfiguration = defineCreateObjectAction({
  objectType: objWorkerDeployment,
  apiName: "deploy-worker-configuration",
  displayName: "Deploy Worker Configuration",
  description: "Deploys or updates a Cloudflare Worker configuration for Managon asset serving.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    compatibilityDate: reqStr(),
    assetsDirectory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
