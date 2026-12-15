export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3020" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-302-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.rollingstockmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3020" as const;
export const ONTOLOGY_DISPLAY_NAME = "Railway Rolling Stock Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 3020 — design-authority, type-approval, fabrication, welding, inspection, and production governance of railway locomotives and rolling stock." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rolling-stock-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DesignAuthorityRecord": "entityId",
  "FabricationWorkOrder": "entityId",
  "InspectionResult": "entityId",
  "ProductionBatch": "entityId",
  "TypeApprovalScope": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "grant-design-authority": {
    "objectType": "DesignAuthorityRecord",
    "primaryKey": "entityId"
  },
  "issue-fabrication-order": {
    "objectType": "FabricationWorkOrder",
    "primaryKey": "entityId"
  },
  "record-inspection-outcome": {
    "objectType": "InspectionResult",
    "primaryKey": "entityId"
  },
  "close-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "certify-type-approval-scope": {
    "objectType": "TypeApprovalScope",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
