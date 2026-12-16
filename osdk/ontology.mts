import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCoworkBlueprintEntry = defineObject({
  apiName: "CoworkBlueprintEntry",
  displayName: "Cowork Blueprint Entry",
  pluralDisplayName: "Cowork Blueprint Entrys",
  description: "A governed blueprint classification entry from blueprint.edn, binding ISIC Rev.5 codes to domain scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainScope: str(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoworkKotobaScript = defineObject({
  apiName: "CoworkKotobaScript",
  displayName: "Cowork Kotoba Script",
  pluralDisplayName: "Cowork Kotoba Scripts",
  description: "A Kotoba S-form script artifact used for rendering, smoke-testing, or doc-claim verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scriptPath: str(),
    scriptPurpose: str(),
    ingressMode: str(),
    lastExecutedAt: ts(),
    executionSucceeded: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoworkWorkerBundle = defineObject({
  apiName: "CoworkWorkerBundle",
  displayName: "Cowork Worker Bundle",
  pluralDisplayName: "Cowork Worker Bundles",
  description: "A compiled shadow-cljs ESM bundle artifact referenced by wrangler.jsonc as the Worker main entry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundlePath: str(),
    sourceEntryNs: str(),
    targetFormat: str(),
    compiledAt: ts(),
    wranglerMainMatches: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoworkRouteHandler = defineObject({
  apiName: "CoworkRouteHandler",
  displayName: "Cowork Route Handler",
  pluralDisplayName: "Cowork Route Handlers",
  description: "A decision-shaped route handler from src/cowork/route.cljc that determines which handler responds to a request.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handlerNs: str(),
    routePattern: str(),
    testableWithoutBrowser: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoworkMigrationRecord = defineObject({
  apiName: "CoworkMigrationRecord",
  displayName: "Cowork Migration Record",
  pluralDisplayName: "Cowork Migration Records",
  description: "A record of a migration step from the TypeScript/Svelte appview to ClojureScript, tracked per ADR-0001.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    fromStack: str(),
    toStack: str(),
    completedAt: ts(),
    migrationCompleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoworkViewPage = defineObject({
  apiName: "CoworkViewPage",
  displayName: "Cowork View Page",
  pluralDisplayName: "Cowork View Pages",
  description: "A rendered view page artifact from src/cowork/view.cljc using jp-go-dds hiccup rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageNs: str(),
    renderFramework: str(),
    pageUrl: str(),
    lastRenderedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCoworkBlueprintHasKotobaScript = defineLink({
  apiName: "coworkBlueprintHasKotobaScript",
  one: {
    object: objCoworkBlueprintEntry,
    metadata: {
      apiName: "kotobaScripts",
      displayName: "kotobaScripts",
      pluralDisplayName: "kotobaScripts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoworkKotobaScript,
    metadata: {
      apiName: "blueprintEntry",
      displayName: "blueprintEntry",
      pluralDisplayName: "blueprintEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoworkBlueprintHasWorkerBundle = defineLink({
  apiName: "coworkBlueprintHasWorkerBundle",
  one: {
    object: objCoworkBlueprintEntry,
    metadata: {
      apiName: "workerBundles",
      displayName: "workerBundles",
      pluralDisplayName: "workerBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoworkWorkerBundle,
    metadata: {
      apiName: "blueprintEntry",
      displayName: "blueprintEntry",
      pluralDisplayName: "blueprintEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoworkRouteHandlerServesViewPage = defineLink({
  apiName: "coworkRouteHandlerServesViewPage",
  one: {
    object: objCoworkRouteHandler,
    metadata: {
      apiName: "servedPages",
      displayName: "servedPages",
      pluralDisplayName: "servedPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoworkViewPage,
    metadata: {
      apiName: "servingHandler",
      displayName: "servingHandler",
      pluralDisplayName: "servingHandler",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoworkMigrationRecordCoversWorkerBundle = defineLink({
  apiName: "coworkMigrationRecordCoversWorkerBundle",
  one: {
    object: objCoworkMigrationRecord,
    metadata: {
      apiName: "coveredBundles",
      displayName: "coveredBundles",
      pluralDisplayName: "coveredBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoworkWorkerBundle,
    metadata: {
      apiName: "migrationRecord",
      displayName: "migrationRecord",
      pluralDisplayName: "migrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoworkKotobaScriptProducesWorkerBundle = defineLink({
  apiName: "coworkKotobaScriptProducesWorkerBundle",
  one: {
    object: objCoworkKotobaScript,
    metadata: {
      apiName: "producedBundles",
      displayName: "producedBundles",
      pluralDisplayName: "producedBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoworkWorkerBundle,
    metadata: {
      apiName: "producingScript",
      displayName: "producingScript",
      pluralDisplayName: "producingScript",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "coworkGraphConnectorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "coworkGraphConnectorGovernedRecords",
      displayName: "coworkGraphConnectorGovernedRecords",
      pluralDisplayName: "coworkGraphConnectorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoworkBlueprintEntry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "coworkGraphConnectorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "coworkGraphConnectorDomainItems",
      displayName: "coworkGraphConnectorDomainItems",
      pluralDisplayName: "coworkGraphConnectorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoworkBlueprintEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCoworkBlueprintEntry = defineCreateObjectAction({
  objectType: objCoworkBlueprintEntry,
  apiName: "register-cowork-blueprint-entry",
  displayName: "Register Cowork Blueprint Entry",
  description: "Registers a new blueprint classification entry with ISIC Rev.5 code and domain scope from blueprint.edn.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQualifyCoworkKotobaIngress = defineCreateObjectAction({
  objectType: objCoworkKotobaScript,
  apiName: "qualify-cowork-kotoba-ingress",
  displayName: "Qualify Cowork Kotoba Ingress",
  description: "Updates the ingress qualification mode of a Kotoba script artifact (native-aot, wasm-aot, or pending).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scriptPath: reqStr(),
    scriptPurpose: reqStr(),
    ingressMode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileCoworkWorkerBundle = defineCreateObjectAction({
  objectType: objCoworkWorkerBundle,
  apiName: "compile-cowork-worker-bundle",
  displayName: "Compile Cowork Worker Bundle",
  description: "Records a shadow-cljs compilation event, verifying that the output path matches wrangler.jsonc main.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundlePath: reqStr(),
    sourceEntryNs: reqStr(),
    targetFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCoworkMigration = defineCreateObjectAction({
  objectType: objCoworkMigrationRecord,
  apiName: "record-cowork-migration",
  displayName: "Record Cowork Migration Step",
  description: "Logs a migration step from the TypeScript/Svelte stack to ClojureScript per ADR-0001.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationId: reqStr(),
    fromStack: reqStr(),
    toStack: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCoworkDocsClaims = defineCreateObjectAction({
  objectType: objCoworkKotobaScript,
  apiName: "verify-cowork-docs-claims",
  displayName: "Verify Cowork Docs Claims",
  description: "Triggers re-verification of documentation claims against the repository tree, checking shadow output, wrangler main, and export ns alignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scriptPath: reqStr(),
    scriptPurpose: reqStr(),
    ingressMode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCoworkRouteHandler = defineCreateObjectAction({
  objectType: objCoworkRouteHandler,
  apiName: "register-cowork-route-handler",
  displayName: "Register Cowork Route Handler",
  description: "Registers a new decision-shaped route handler from the .cljc source, marking its testability without a browser.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handlerNs: reqStr(),
    routePattern: reqStr(),
    testableWithoutBrowser: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
