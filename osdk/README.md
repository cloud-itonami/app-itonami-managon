<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-managon — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-managon-v1`
- **Display Name**: Managon Kotodama Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `managonKotodamaOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `managonKotodamaOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ManagonDocument` (PK: `entityId`) — A versioned document artifact published to IPFS via the Kotodama network, representing the canonical content record for the Managon application.
- `QuorumNode` (PK: `entityId`) — A named node in the Kotodama quorum responsible for consensus participation and document replication across the distributed network.
- `WorkerDeployment` (PK: `entityId`) — A Cloudflare Worker deployment configuration governing the runtime environment, routing, and resource allocation for Managon services.
- `KotobaContract` (PK: `entityId`) — A Kotoba S-form specification defining the structural and behavioral invariants that govern ontology artifacts and their interactions.
- `MigrationRecord` (PK: `entityId`) — An auditable record of a schema or deployment migration, tracking state transitions and verification outcomes across the Managon platform.
