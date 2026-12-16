export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cowork" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cowork-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.coworkgraphconnector" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCowork" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cowork Graph Connector Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Cowork MCP bridge appview, governing blueprint entries, Kotoba scripts, worker bundles, route handlers, migration records, and view pages across the TypeScript-to-ClojureScript transi" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "coworkGraphConnectorToRepositoryAnchor",
    "fromObject": "CoworkBlueprintEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "coworkGraphConnectorToCanonicalParent",
    "fromObject": "CoworkBlueprintEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/cowork-graph-connector-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CoworkBlueprintEntry": "entityId",
  "CoworkKotobaScript": "entityId",
  "CoworkWorkerBundle": "entityId",
  "CoworkRouteHandler": "entityId",
  "CoworkMigrationRecord": "entityId",
  "CoworkViewPage": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-cowork-blueprint-entry": {
    "objectType": "CoworkBlueprintEntry",
    "primaryKey": "entityId"
  },
  "qualify-cowork-kotoba-ingress": {
    "objectType": "CoworkKotobaScript",
    "primaryKey": "entityId"
  },
  "compile-cowork-worker-bundle": {
    "objectType": "CoworkWorkerBundle",
    "primaryKey": "entityId"
  },
  "record-cowork-migration": {
    "objectType": "CoworkMigrationRecord",
    "primaryKey": "entityId"
  },
  "verify-cowork-docs-claims": {
    "objectType": "CoworkKotobaScript",
    "primaryKey": "entityId"
  },
  "register-cowork-route-handler": {
    "objectType": "CoworkRouteHandler",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
