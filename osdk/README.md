<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cowork — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cowork-v1`
- **Display Name**: Cowork Graph Connector Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `coworkGraphConnectorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `coworkGraphConnectorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CoworkBlueprintEntry` (PK: `entityId`) — A governed blueprint classification entry from blueprint.edn, binding ISIC Rev.5 codes to domain scope.
- `CoworkKotobaScript` (PK: `entityId`) — A Kotoba S-form script artifact used for rendering, smoke-testing, or doc-claim verification.
- `CoworkWorkerBundle` (PK: `entityId`) — A compiled shadow-cljs ESM bundle artifact referenced by wrangler.jsonc as the Worker main entry.
- `CoworkRouteHandler` (PK: `entityId`) — A decision-shaped route handler from src/cowork/route.cljc that determines which handler responds to a request.
- `CoworkMigrationRecord` (PK: `entityId`) — A record of a migration step from the TypeScript/Svelte appview to ClojureScript, tracked per ADR-0001.
- `CoworkViewPage` (PK: `entityId`) — A rendered view page artifact from src/cowork/view.cljc using jp-go-dds hiccup rendering.
