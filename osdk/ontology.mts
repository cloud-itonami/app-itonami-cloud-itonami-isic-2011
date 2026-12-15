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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2011 under ADR-2608130100 and ADR-0093.",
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

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single manufacturing batch of basic chemicals tracked from raw-material intake through process execution, inspection, and release.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productCode: str(),
    quantityKg: dbl(),
    status: str(),
    startedAt: ts(),
    releasedAt: ts(),
    isSafetyCritical: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessSafetyRecord = defineObject({
  apiName: "ProcessSafetyRecord",
  displayName: "Process Safety Record",
  pluralDisplayName: "Process Safety Records",
  description: "A safety observation or concern logged during chemical production, gated by the Chemical Safety Governor.",
  primaryKeyPropertyApiName: "safetyRecordId",
  titlePropertyApiName: "safetyRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    safetyRecordId: str(),
    severity: str(),
    description: str(),
    reportedAt: ts(),
    resolvedAt: ts(),
    requiresHumanSignoff: bool(),
    batchId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoboticInspection = defineObject({
  apiName: "RoboticInspection",
  displayName: "Robotic Inspection",
  pluralDisplayName: "Robotic Inspections",
  description: "An automated inspection event performed by a robotic agent on a production batch.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    robotId: str(),
    passRate: dbl(),
    performedAt: ts(),
    passed: bool(),
    defectCount: int(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReleaseDisclosure = defineObject({
  apiName: "ReleaseDisclosure",
  displayName: "Release Disclosure",
  pluralDisplayName: "Release Disclosures",
  description: "A public disclosure record documenting the release of a production batch to market.",
  primaryKeyPropertyApiName: "disclosureId",
  titlePropertyApiName: "disclosureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    disclosureId: str(),
    disclosedAt: ts(),
    disclosureUrl: str(),
    isPublic: bool(),
    signoffOperatorId: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Maintenance Schedule",
  pluralDisplayName: "Maintenance Schedules",
  description: "A scheduled maintenance event for production equipment or robotic agents.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    equipmentId: str(),
    scheduledAt: ts(),
    completedAt: ts(),
    isOverdue: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChemicalSafetyGovernor = defineObject({
  apiName: "ChemicalSafetyGovernor",
  displayName: "Chemical Safety Governor",
  pluralDisplayName: "Chemical Safety Governors",
  description: "The independent governance actor that gates high-risk actions and enforces safety-critical process parameters.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governanceLevel: str(),
    activeRules: int(),
    lastEvaluatedAt: ts(),
    isEnforcing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchHasSafetyRecord = defineLink({
  apiName: "batchHasSafetyRecord",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "safetyRecords",
      displayName: "safetyRecords",
      pluralDisplayName: "safetyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessSafetyRecord,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasInspection = defineLink({
  apiName: "batchHasInspection",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoboticInspection,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasDisclosure = defineLink({
  apiName: "batchHasDisclosure",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "disclosures",
      displayName: "disclosures",
      pluralDisplayName: "disclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReleaseDisclosure,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkGovernorMonitorsBatch = defineLink({
  apiName: "governorMonitorsBatch",
  one: {
    object: objChemicalSafetyGovernor,
    metadata: {
      apiName: "monitoredBatches",
      displayName: "monitoredBatches",
      pluralDisplayName: "monitoredBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkGovernorMonitorsSafetyRecord = defineLink({
  apiName: "governorMonitorsSafetyRecord",
  one: {
    object: objChemicalSafetyGovernor,
    metadata: {
      apiName: "monitoredSafetyRecords",
      displayName: "monitoredSafetyRecords",
      pluralDisplayName: "monitoredSafetyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessSafetyRecord,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Creates a new production batch record with initial status and product classification.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productCode: reqStr(),
    quantityKg: reqDbl(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objProcessSafetyRecord,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Logs a new safety concern against a production batch, triggering governor evaluation.",
  status: "active",
  parameterConfiguration: {
    safetyRecordId: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReleaseBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "release-batch",
  displayName: "Release Batch",
  description: "Releases a production batch to market; requires human sign-off if safety-critical.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productCode: reqStr(),
    quantityKg: reqDbl(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "schedule-maintenance",
  displayName: "Schedule Maintenance",
  description: "Creates a new maintenance schedule entry for equipment or robotic agents.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    equipmentId: reqStr(),
    scheduledAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordRoboticInspection = defineCreateObjectAction({
  objectType: objRoboticInspection,
  apiName: "record-robotic-inspection",
  displayName: "Record Robotic Inspection",
  description: "Records the outcome of a robotic inspection event on a production batch.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    robotId: reqStr(),
    passRate: reqDbl(),
    performedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishReleaseDisclosure = defineCreateObjectAction({
  objectType: objReleaseDisclosure,
  apiName: "publish-release-disclosure",
  displayName: "Publish Release Disclosure",
  description: "Publishes a public disclosure record for a released batch with operator sign-off.",
  status: "active",
  parameterConfiguration: {
    disclosureId: reqStr(),
    disclosedAt: reqTs(),
    disclosureUrl: reqStr(),
    isPublic: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
