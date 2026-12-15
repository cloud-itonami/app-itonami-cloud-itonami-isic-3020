import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordInspectionOutcome {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCount: {
      displayName: 'DefectCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    inspectionDate: {
      displayName: 'InspectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    inspectionType: {
      displayName: 'InspectionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectorId: {
      displayName: 'InspectorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pass: {
      displayName: 'Pass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    unitSerialNumber: {
      displayName: 'UnitSerialNumber';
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
   * Log the result of a quality inspection (visual, NDT, dimensional) against a fabricated unit.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly inspectionType: ActionParam.PrimitiveType<'string'>;

    readonly inspectorId: ActionParam.PrimitiveType<'string'>;

    readonly pass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly unitSerialNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the result of a quality inspection (visual, NDT, dimensional) against a fabricated unit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordInspectionOutcome.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordInspectionOutcome.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the result of a quality inspection (visual, NDT, dimensional) against a fabricated unit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [defectCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectionDate]
 * @param {ActionParam.PrimitiveType<"string">} inspectionType
 * @param {ActionParam.PrimitiveType<"string">} inspectorId
 * @param {ActionParam.PrimitiveType<"boolean">} [pass]
 * @param {ActionParam.PrimitiveType<"string">} unitSerialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordInspectionOutcome extends ActionDefinition<recordInspectionOutcome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordInspectionOutcome';
    description: 'Log the result of a quality inspection (visual, NDT, dimensional) against a fabricated unit.';
    displayName: 'Record Inspection Outcome';
    modifiedEntities: {
      InspectionResult: {
        created: true;
        modified: false;
      };
    };
    parameters: recordInspectionOutcome.ParamsDefinition;
    rid: 'ri.action.record-inspection-outcome';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-inspection-outcome';

    signatures: recordInspectionOutcome.Signatures;
  };
  apiName: 'recordInspectionOutcome';
  type: 'action';
  unsanitizedApiName: 'record-inspection-outcome';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordInspectionOutcome: recordInspectionOutcome = {
  apiName: 'recordInspectionOutcome',
  type: 'action',
  unsanitizedApiName: 'record-inspection-outcome',
  osdkMetadata: $osdkMetadata,
};
