import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueFabricationOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completed: {
      displayName: 'Completed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    productFamily: {
      displayName: 'ProductFamily';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roboticsStationId: {
      displayName: 'RoboticsStationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    subAssemblyCode: {
      displayName: 'SubAssemblyCode';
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
   * Open a new robotics-assisted fabrication work order for a sub-assembly within a production batch.
   */
  export interface Params {
    readonly completed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly productFamily: ActionParam.PrimitiveType<'string'>;

    readonly roboticsStationId: ActionParam.PrimitiveType<'string'>;

    readonly scheduledEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduledStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly subAssemblyCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Open a new robotics-assisted fabrication work order for a sub-assembly within a production batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueFabricationOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueFabricationOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Open a new robotics-assisted fabrication work order for a sub-assembly within a production batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [completed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} productFamily
 * @param {ActionParam.PrimitiveType<"string">} roboticsStationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledStart]
 * @param {ActionParam.PrimitiveType<"string">} subAssemblyCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueFabricationOrder extends ActionDefinition<issueFabricationOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueFabricationOrder';
    description: 'Open a new robotics-assisted fabrication work order for a sub-assembly within a production batch.';
    displayName: 'Issue Fabrication Work Order';
    modifiedEntities: {
      FabricationWorkOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: issueFabricationOrder.ParamsDefinition;
    rid: 'ri.action.issue-fabrication-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-fabrication-order';

    signatures: issueFabricationOrder.Signatures;
  };
  apiName: 'issueFabricationOrder';
  type: 'action';
  unsanitizedApiName: 'issue-fabrication-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueFabricationOrder: issueFabricationOrder = {
  apiName: 'issueFabricationOrder',
  type: 'action',
  unsanitizedApiName: 'issue-fabrication-order',
  osdkMetadata: $osdkMetadata,
};
