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
    ingressQualified: {
      displayName: 'IngressQualified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastRun: {
      displayName: 'LastRun';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Marks a .kotoba script as having passed ingress capability qualification for native-aot or wasm-aot.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingressQualified: ActionParam.PrimitiveType<'boolean'>;

    readonly lastRun?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scriptPath: ActionParam.PrimitiveType<'string'>;

    readonly scriptPurpose: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a .kotoba script as having passed ingress capability qualification for native-aot or wasm-aot.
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
 * Marks a .kotoba script as having passed ingress capability qualification for native-aot or wasm-aot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} ingressQualified
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRun]
 * @param {ActionParam.PrimitiveType<"string">} scriptPath
 * @param {ActionParam.PrimitiveType<"string">} scriptPurpose
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface qualifyCoworkKotobaIngress extends ActionDefinition<qualifyCoworkKotobaIngress.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'qualifyCoworkKotobaIngress';
    description: 'Marks a .kotoba script as having passed ingress capability qualification for native-aot or wasm-aot.';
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
