export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cowork" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cowork-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.coworkgraphconnector" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCowork" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cowork Graph Connector Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Cowork MCP bridge appview that routes requests, renders pages, and verifies build-artifact integrity across ClojureScript and Kotoba S-form boundaries." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cowork-graph-connector-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CoworkRouteHandler": "entityId",
  "CoworkViewPage": "entityId",
  "CoworkWorkerBundle": "entityId",
  "CoworkKotobaScript": "entityId",
  "CoworkMigrationRecord": "entityId",
  "CoworkBlueprintEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-cowork-route-handler": {
    "objectType": "CoworkRouteHandler",
    "primaryKey": "entityId"
  },
  "compile-cowork-worker-bundle": {
    "objectType": "CoworkWorkerBundle",
    "primaryKey": "entityId"
  },
  "verify-cowork-docs-claims": {
    "objectType": "CoworkKotobaScript",
    "primaryKey": "entityId"
  },
  "record-cowork-migration": {
    "objectType": "CoworkMigrationRecord",
    "primaryKey": "entityId"
  },
  "qualify-cowork-kotoba-ingress": {
    "objectType": "CoworkKotobaScript",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
