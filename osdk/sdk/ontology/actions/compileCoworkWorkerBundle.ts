import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileCoworkWorkerBundle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundlePath: {
      displayName: 'BundlePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    compiledAt: {
      displayName: 'CompiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    sourceEntryNs: {
      displayName: 'SourceEntryNs';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetFormat: {
      displayName: 'TargetFormat';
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
    wranglerMainMatches: {
      displayName: 'WranglerMainMatches';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Records a shadow-cljs compilation event, verifying that the output path matches wrangler.jsonc main.
   */
  export interface Params {
    readonly bundlePath: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly compiledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceEntryNs: ActionParam.PrimitiveType<'string'>;

    readonly targetFormat: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wranglerMainMatches?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a shadow-cljs compilation event, verifying that the output path matches wrangler.jsonc main.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileCoworkWorkerBundle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileCoworkWorkerBundle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a shadow-cljs compilation event, verifying that the output path matches wrangler.jsonc main.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bundlePath
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [compiledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceEntryNs
 * @param {ActionParam.PrimitiveType<"string">} targetFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [wranglerMainMatches]
 */
export interface compileCoworkWorkerBundle extends ActionDefinition<compileCoworkWorkerBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileCoworkWorkerBundle';
    description: 'Records a shadow-cljs compilation event, verifying that the output path matches wrangler.jsonc main.';
    displayName: 'Compile Cowork Worker Bundle';
    modifiedEntities: {
      CoworkWorkerBundle: {
        created: true;
        modified: false;
      };
    };
    parameters: compileCoworkWorkerBundle.ParamsDefinition;
    rid: 'ri.action.compile-cowork-worker-bundle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-cowork-worker-bundle';

    signatures: compileCoworkWorkerBundle.Signatures;
  };
  apiName: 'compileCoworkWorkerBundle';
  type: 'action';
  unsanitizedApiName: 'compile-cowork-worker-bundle';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileCoworkWorkerBundle: compileCoworkWorkerBundle = {
  apiName: 'compileCoworkWorkerBundle',
  type: 'action',
  unsanitizedApiName: 'compile-cowork-worker-bundle',
  osdkMetadata: $osdkMetadata,
};
