import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueSafetyTestReport {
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    issuingOperatorId: {
      displayName: 'IssuingOperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    overallPass: {
      displayName: 'OverallPass';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportVersion: {
      displayName: 'ReportVersion';
      multiplicity: false;
      nullable: true;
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
   * Finalize and issue a Battery Safety Test Report after all verification, screening, and crush-test steps pass.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly issuingOperatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly overallPass: ActionParam.PrimitiveType<'boolean'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly reportVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize and issue a Battery Safety Test Report after all verification, screening, and crush-test steps pass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueSafetyTestReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueSafetyTestReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize and issue a Battery Safety Test Report after all verification, screening, and crush-test steps pass.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"string">} [issuingOperatorId]
 * @param {ActionParam.PrimitiveType<"boolean">} overallPass
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"string">} [reportVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueSafetyTestReport extends ActionDefinition<issueSafetyTestReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueSafetyTestReport';
    description: 'Finalize and issue a Battery Safety Test Report after all verification, screening, and crush-test steps pass.';
    displayName: 'Issue Safety Test Report';
    modifiedEntities: {
      BatterySafetyTestReport: {
        created: true;
        modified: false;
      };
    };
    parameters: issueSafetyTestReport.ParamsDefinition;
    rid: 'ri.action.issue-safety-test-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-safety-test-report';

    signatures: issueSafetyTestReport.Signatures;
  };
  apiName: 'issueSafetyTestReport';
  type: 'action';
  unsanitizedApiName: 'issue-safety-test-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueSafetyTestReport: issueSafetyTestReport = {
  apiName: 'issueSafetyTestReport',
  type: 'action',
  unsanitizedApiName: 'issue-safety-test-report',
  osdkMetadata: $osdkMetadata,
};
