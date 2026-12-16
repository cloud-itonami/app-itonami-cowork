import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace qualifyCoworkKotobaIngress {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    executionSucceeded: {
      displayName: 'ExecutionSucceeded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingressMode: {
      displayName: 'IngressMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastExecutedAt: {
      displayName: 'LastExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    scriptPath: {
      displayName: 'ScriptPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scriptPurpose: {
      displayName: 'ScriptPurpose';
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
   * Updates the ingress qualification mode of a Kotoba script artifact (native-aot, wasm-aot, or pending).
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionSucceeded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingressMode: ActionParam.PrimitiveType<'string'>;

    readonly lastExecutedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scriptPath: ActionParam.PrimitiveType<'string'>;

    readonly scriptPurpose: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the ingress qualification mode of a Kotoba script artifact (native-aot, wasm-aot, or pending).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: qualifyCoworkKotobaIngress.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<qualifyCoworkKotobaIngress.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the ingress qualification mode of a Kotoba script artifact (native-aot, wasm-aot, or pending).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [executionSucceeded]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ingressMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastExecutedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} scriptPath
 * @param {ActionParam.PrimitiveType<"string">} scriptPurpose
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface qualifyCoworkKotobaIngress extends ActionDefinition<qualifyCoworkKotobaIngress.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'qualifyCoworkKotobaIngress';
    description: 'Updates the ingress qualification mode of a Kotoba script artifact (native-aot, wasm-aot, or pending).';
    displayName: 'Qualify Cowork Kotoba Ingress';
    modifiedEntities: {
      CoworkKotobaScript: {
        created: true;
        modified: false;
      };
    };
    parameters: qualifyCoworkKotobaIngress.ParamsDefinition;
    rid: 'ri.action.qualify-cowork-kotoba-ingress';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'qualify-cowork-kotoba-ingress';

    signatures: qualifyCoworkKotobaIngress.Signatures;
  };
  apiName: 'qualifyCoworkKotobaIngress';
  type: 'action';
  unsanitizedApiName: 'qualify-cowork-kotoba-ingress';
  osdkMetadata: typeof $osdkMetadata;
}

export const qualifyCoworkKotobaIngress: qualifyCoworkKotobaIngress = {
  apiName: 'qualifyCoworkKotobaIngress',
  type: 'action',
  unsanitizedApiName: 'qualify-cowork-kotoba-ingress',
  osdkMetadata: $osdkMetadata,
};
