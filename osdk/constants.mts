export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2011" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-201-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitybasicchemicalsmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2011" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Basic Chemicals Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2011 basic-chemicals production covering batch records, process-safety governance, robotic inspection, and release-disclosure workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-basic-chemicals-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "ProcessSafetyRecord": "safetyRecordId",
  "RoboticInspection": "inspectionId",
  "ReleaseDisclosure": "disclosureId",
  "MaintenanceSchedule": "scheduleId",
  "ChemicalSafetyGovernor": "governorId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "flag-safety-concern": {
    "objectType": "ProcessSafetyRecord",
    "primaryKey": "safetyRecordId"
  },
  "release-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "record-robotic-inspection": {
    "objectType": "RoboticInspection",
    "primaryKey": "inspectionId"
  },
  "publish-release-disclosure": {
    "objectType": "ReleaseDisclosure",
    "primaryKey": "disclosureId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
