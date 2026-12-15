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
  description: "Common governed interface for cloud-itonami/app-itonami-cowork under ADR-2608130100 and ADR-0093.",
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

export const objCoworkRouteHandler = defineObject({
  apiName: "CoworkRouteHandler",
  displayName: "Cowork Route Handler",
  pluralDisplayName: "Cowork Route Handlers",
  description: "A decision node in the .cljc routing layer that determines which handler responds to an incoming request.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handlerName: str(),
    routePattern: str(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoworkViewPage = defineObject({
  apiName: "CoworkViewPage",
  displayName: "Cowork View Page",
  pluralDisplayName: "Cowork View Pages",
  description: "A hiccup-rendered page definition in the view layer, representing a user-facing page served by the appview.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageName: str(),
    renderFunction: str(),
    designSystemRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoworkWorkerBundle = defineObject({
  apiName: "CoworkWorkerBundle",
  displayName: "Cowork Worker Bundle",
  pluralDisplayName: "Cowork Worker Bundles",
  description: "The compiled shadow-cljs ESM bundle that serves as the Cloudflare Worker entry point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundlePath: str(),
    exportNamespace: str(),
    wranglerMainRef: str(),
    buildTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoworkKotobaScript = defineObject({
  apiName: "CoworkKotobaScript",
  displayName: "Cowork Kotoba Script",
  pluralDisplayName: "Cowork Kotoba Scripts",
  description: "A .kotoba S-form script used for rendering, smoke testing, or documentation verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scriptPath: str(),
    scriptPurpose: str(),
    ingressQualified: bool(),
    lastRun: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoworkMigrationRecord = defineObject({
  apiName: "CoworkMigrationRecord",
  displayName: "Cowork Migration Record",
  pluralDisplayName: "Cowork Migration Records",
  description: "A record tracking the migration of a component from one runtime (TypeScript/Svelte) to another (ClojureScript/Kotoba).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    sourceRuntime: str(),
    targetRuntime: str(),
    migrationDate: ts(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoworkBlueprintEntry = defineObject({
  apiName: "CoworkBlueprintEntry",
  displayName: "Cowork Blueprint Entry",
  pluralDisplayName: "Cowork Blueprint Entrys",
  description: "A registry entry in blueprint.edn that classifies the appview by ISIC code and domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    isicCode: str(),
    domainClassification: str(),
    registryStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCoworkRouteServesView = defineLink({
  apiName: "coworkRouteServesView",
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

export const linkCoworkWorkerCompilesRoute = defineLink({
  apiName: "coworkWorkerCompilesRoute",
  one: {
    object: objCoworkWorkerBundle,
    metadata: {
      apiName: "compiledHandlers",
      displayName: "compiledHandlers",
      pluralDisplayName: "compiledHandlers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoworkRouteHandler,
    metadata: {
      apiName: "compilingBundle",
      displayName: "compilingBundle",
      pluralDisplayName: "compilingBundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoworkKotobaVerifiesBundle = defineLink({
  apiName: "coworkKotobaVerifiesBundle",
  one: {
    object: objCoworkKotobaScript,
    metadata: {
      apiName: "verifiedBundles",
      displayName: "verifiedBundles",
      pluralDisplayName: "verifiedBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoworkWorkerBundle,
    metadata: {
      apiName: "verifyingScript",
      displayName: "verifyingScript",
      pluralDisplayName: "verifyingScript",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoworkMigrationTargetsRoute = defineLink({
  apiName: "coworkMigrationTargetsRoute",
  one: {
    object: objCoworkMigrationRecord,
    metadata: {
      apiName: "migratedHandlers",
      displayName: "migratedHandlers",
      pluralDisplayName: "migratedHandlers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoworkRouteHandler,
    metadata: {
      apiName: "migrationRecord",
      displayName: "migrationRecord",
      pluralDisplayName: "migrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoworkBlueprintClassifiesWorker = defineLink({
  apiName: "coworkBlueprintClassifiesWorker",
  one: {
    object: objCoworkBlueprintEntry,
    metadata: {
      apiName: "classifiedBundles",
      displayName: "classifiedBundles",
      pluralDisplayName: "classifiedBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoworkWorkerBundle,
    metadata: {
      apiName: "classifyingBlueprint",
      displayName: "classifyingBlueprint",
      pluralDisplayName: "classifyingBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCoworkRouteHandler = defineCreateObjectAction({
  objectType: objCoworkRouteHandler,
  apiName: "register-cowork-route-handler",
  displayName: "Register Cowork Route Handler",
  description: "Registers a new route handler in the .cljc routing decision layer, assigning a route pattern and handler function name.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handlerName: reqStr(),
    routePattern: reqStr(),
    isActive: reqBool(),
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
  description: "Triggers a shadow-cljs compilation and records the output bundle path, export namespace, and build timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundlePath: reqStr(),
    exportNamespace: reqStr(),
    wranglerMainRef: reqStr(),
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
  description: "Executes the verify-docs-claims Kotoba script to confirm that shadow output, wrangler main, and export ns names are aligned.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scriptPath: reqStr(),
    scriptPurpose: reqStr(),
    ingressQualified: reqBool(),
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
  displayName: "Record Cowork Migration",
  description: "Logs a runtime migration event with source/target runtimes, date, and completion status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationId: reqStr(),
    sourceRuntime: reqStr(),
    targetRuntime: reqStr(),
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
  description: "Marks a .kotoba script as having passed ingress capability qualification for native-aot or wasm-aot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scriptPath: reqStr(),
    scriptPurpose: reqStr(),
    ingressQualified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
