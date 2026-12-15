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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3020 under ADR-2608130100 and ADR-0093.",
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

export const objDesignAuthorityRecord = defineObject({
  apiName: "DesignAuthorityRecord",
  displayName: "Design Authority Record",
  pluralDisplayName: "Design Authority Records",
  description: "A formal design-authority scope entry governing the engineering design and type-approval pathway for a rolling-stock product family.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approvalScopeCode: str(),
    issuingBody: str(),
    issueDate: ts(),
    validUntil: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFabricationWorkOrder = defineObject({
  apiName: "FabricationWorkOrder",
  displayName: "Fabrication Work Order",
  pluralDisplayName: "Fabrication Work Orders",
  description: "A robotics-assisted fabrication work order for a specific locomotive or wagon sub-assembly.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productFamily: str(),
    subAssemblyCode: str(),
    roboticsStationId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    completed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionResult = defineObject({
  apiName: "InspectionResult",
  displayName: "Inspection Result",
  pluralDisplayName: "Inspection Results",
  description: "Quality inspection outcome for a fabricated rolling-stock unit, including dimensional and NDT findings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitSerialNumber: str(),
    inspectionType: str(),
    inspectorId: str(),
    inspectionDate: ts(),
    pass: bool(),
    defectCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A production batch of rolling-stock units manufactured under a single design-authority scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    unitCount: int(),
    startedAt: ts(),
    finishedAt: ts(),
    yieldRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTypeApprovalScope = defineObject({
  apiName: "TypeApprovalScope",
  displayName: "Type Approval Scope",
  pluralDisplayName: "Type Approval Scopes",
  description: "A regulatory type-approval scope under EU TSI that defines which rolling-stock configurations are certified for mainline operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tsiReference: str(),
    vehicleCategory: str(),
    maxAxleLoadTonnes: dbl(),
    certifiedAt: ts(),
    revocationReason: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit ledger entry recording a governance decision or state transition in the manufacturing pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCode: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDesignAuthorityCoversBatch = defineLink({
  apiName: "designAuthorityCoversBatch",
  one: {
    object: objDesignAuthorityRecord,
    metadata: {
      apiName: "coveredBatches",
      displayName: "coveredBatches",
      pluralDisplayName: "coveredBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "governingAuthority",
      displayName: "governingAuthority",
      pluralDisplayName: "governingAuthority",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTypeApprovalScopeAuthorizesDesign = defineLink({
  apiName: "typeApprovalScopeAuthorizesDesign",
  one: {
    object: objTypeApprovalScope,
    metadata: {
      apiName: "authorizingScopes",
      displayName: "authorizingScopes",
      pluralDisplayName: "authorizingScopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignAuthorityRecord,
    metadata: {
      apiName: "authorizedDesign",
      displayName: "authorizedDesign",
      pluralDisplayName: "authorizedDesign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFabricationOrderProducesBatch = defineLink({
  apiName: "fabricationOrderProducesBatch",
  one: {
    object: objFabricationWorkOrder,
    metadata: {
      apiName: "producingOrders",
      displayName: "producingOrders",
      pluralDisplayName: "producingOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectionVerifiesUnit = defineLink({
  apiName: "inspectionVerifiesUnit",
  one: {
    object: objFabricationWorkOrder,
    metadata: {
      apiName: "inspectionResults",
      displayName: "inspectionResults",
      pluralDisplayName: "inspectionResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionResult,
    metadata: {
      apiName: "verifiedOrder",
      displayName: "verifiedOrder",
      pluralDisplayName: "verifiedOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsTransition = defineLink({
  apiName: "auditEntryRecordsTransition",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedBatch",
      displayName: "recordedBatch",
      pluralDisplayName: "recordedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionGrantDesignAuthority = defineCreateObjectAction({
  objectType: objDesignAuthorityRecord,
  apiName: "grant-design-authority",
  displayName: "Grant Design Authority",
  description: "Create or renew a design-authority record for a rolling-stock product family under a notified body.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approvalScopeCode: reqStr(),
    issuingBody: reqStr(),
    issueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueFabricationOrder = defineCreateObjectAction({
  objectType: objFabricationWorkOrder,
  apiName: "issue-fabrication-order",
  displayName: "Issue Fabrication Work Order",
  description: "Open a new robotics-assisted fabrication work order for a sub-assembly within a production batch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productFamily: reqStr(),
    subAssemblyCode: reqStr(),
    roboticsStationId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordInspectionOutcome = defineCreateObjectAction({
  objectType: objInspectionResult,
  apiName: "record-inspection-outcome",
  displayName: "Record Inspection Outcome",
  description: "Log the result of a quality inspection (visual, NDT, dimensional) against a fabricated unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitSerialNumber: reqStr(),
    inspectionType: reqStr(),
    inspectorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "close-production-batch",
  displayName: "Close Production Batch",
  description: "Finalize a production batch, computing yield rate and triggering audit-ledger recording.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    unitCount: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyTypeApprovalScope = defineCreateObjectAction({
  objectType: objTypeApprovalScope,
  apiName: "certify-type-approval-scope",
  displayName: "Certify Type Approval Scope",
  description: "Register or renew an EU TSI type-approval scope authorizing a vehicle category for mainline operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tsiReference: reqStr(),
    vehicleCategory: reqStr(),
    maxAxleLoadTonnes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append a tamper-evident entry to the immutable audit ledger for a governance state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCode: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
