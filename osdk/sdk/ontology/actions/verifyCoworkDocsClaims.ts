import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCoworkDocsClaims {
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
   * Executes the verify-docs-claims Kotoba script to confirm that shadow output, wrangler main, and export ns names are aligned.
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
     * Executes the verify-docs-claims Kotoba script to confirm that shadow output, wrangler main, and export ns names are aligned.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCoworkDocsClaims.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCoworkDocsClaims.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the verify-docs-claims Kotoba script to confirm that shadow output, wrangler main, and export ns names are aligned.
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
export interface verifyCoworkDocsClaims extends ActionDefinition<verifyCoworkDocsClaims.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCoworkDocsClaims';
    description: 'Executes the verify-docs-claims Kotoba script to confirm that shadow output, wrangler main, and export ns names are aligned.';
    displayName: 'Verify Cowork Docs Claims';
    modifiedEntities: {
      CoworkKotobaScript: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCoworkDocsClaims.ParamsDefinition;
    rid: 'ri.action.verify-cowork-docs-claims';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-cowork-docs-claims';

    signatures: verifyCoworkDocsClaims.Signatures;
  };
  apiName: 'verifyCoworkDocsClaims';
  type: 'action';
  unsanitizedApiName: 'verify-cowork-docs-claims';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCoworkDocsClaims: verifyCoworkDocsClaims = {
  apiName: 'verifyCoworkDocsClaims',
  type: 'action',
  unsanitizedApiName: 'verify-cowork-docs-claims',
  osdkMetadata: $osdkMetadata,
};
