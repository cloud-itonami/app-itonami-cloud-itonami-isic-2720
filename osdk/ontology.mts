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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2720 under ADR-2608130100 and ADR-0093.",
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

export const objCellBatch = defineObject({
  apiName: "CellBatch",
  displayName: "Cell Batch",
  pluralDisplayName: "Cell Batchs",
  description: "A batch of lithium-ion cells or packs received at the plant for manufacturing and safety screening.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchId: str(),
    intakeTimestamp: ts(),
    cellCount: int(),
    supplierCode: str(),
    isQualified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyCertificationEvidence = defineObject({
  apiName: "SafetyCertificationEvidence",
  displayName: "Safety Certification Evidence",
  pluralDisplayName: "Safety Certification Evidences",
  description: "Per-scheme lithium-battery safety-certification evidence checklist item requiring verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceId: str(),
    schemeCode: str(),
    verificationStatus: str(),
    verifiedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityScreeningResult = defineObject({
  apiName: "QualityScreeningResult",
  displayName: "Quality Screening Result",
  pluralDisplayName: "Quality Screening Results",
  description: "End-of-line internal-resistance and capacity-fade defect screening outcome for a cell or pack.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningId: str(),
    internalResistanceMilliOhm: dbl(),
    capacityFadePercent: dbl(),
    screenedAt: ts(),
    isDefective: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrushTestMission = defineObject({
  apiName: "CrushTestMission",
  displayName: "Crush Test Mission",
  pluralDisplayName: "Crush Test Missions",
  description: "Robot UN 38.3 T6 mechanical crush-test simulation mission for a battery cell or pack.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionId: str(),
    targetForceKilonewtons: dbl(),
    missionStatus: str(),
    startedAt: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBatterySafetyTestReport = defineObject({
  apiName: "BatterySafetyTestReport",
  displayName: "Battery Safety Test Report",
  pluralDisplayName: "Battery Safety Test Reports",
  description: "Finalized Battery Safety Test Report issued after all verification, screening, and crush-test steps pass.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportId: str(),
    issuedAt: ts(),
    overallPass: bool(),
    reportVersion: str(),
    issuingOperatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionPhase = defineObject({
  apiName: "ProductionPhase",
  displayName: "Production Phase",
  pluralDisplayName: "Production Phases",
  description: "A named phase in the battery manufacturing workflow (intake, certification, screening, crush-test, report).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startedAt: ts(),
    isCurrent: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCellBatchContainsEvidence = defineLink({
  apiName: "cellBatchContainsEvidence",
  one: {
    object: objCellBatch,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyCertificationEvidence,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellBatchHasScreeningResult = defineLink({
  apiName: "cellBatchHasScreeningResult",
  one: {
    object: objCellBatch,
    metadata: {
      apiName: "screeningResults",
      displayName: "screeningResults",
      pluralDisplayName: "screeningResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityScreeningResult,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrushTestMissionTargetsBatch = defineLink({
  apiName: "crushTestMissionTargetsBatch",
  one: {
    object: objCrushTestMission,
    metadata: {
      apiName: "targetBatches",
      displayName: "targetBatches",
      pluralDisplayName: "targetBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellBatch,
    metadata: {
      apiName: "missionRecord",
      displayName: "missionRecord",
      pluralDisplayName: "missionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatterySafetyTestReportCoversBatch = defineLink({
  apiName: "batterySafetyTestReportCoversBatch",
  one: {
    object: objBatterySafetyTestReport,
    metadata: {
      apiName: "coveredBatches",
      displayName: "coveredBatches",
      pluralDisplayName: "coveredBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellBatch,
    metadata: {
      apiName: "reportRecord",
      displayName: "reportRecord",
      pluralDisplayName: "reportRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductionPhaseGovernsBatch = defineLink({
  apiName: "productionPhaseGovernsBatch",
  one: {
    object: objProductionPhase,
    metadata: {
      apiName: "governedBatches",
      displayName: "governedBatches",
      pluralDisplayName: "governedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellBatch,
    metadata: {
      apiName: "governingPhase",
      displayName: "governingPhase",
      pluralDisplayName: "governingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCellBatch = defineCreateObjectAction({
  objectType: objCellBatch,
  apiName: "register-cell-batch",
  displayName: "Register Cell Batch",
  description: "Register a new lithium-ion cell/pack batch at plant intake, recording supplier, count, and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchId: reqStr(),
    intakeTimestamp: reqTs(),
    cellCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCertificationEvidence = defineCreateObjectAction({
  objectType: objSafetyCertificationEvidence,
  apiName: "verify-certification-evidence",
  displayName: "Verify Certification Evidence",
  description: "Verify a per-scheme safety-certification evidence checklist item and update its verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceId: reqStr(),
    schemeCode: reqStr(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunQualityScreening = defineCreateObjectAction({
  objectType: objQualityScreeningResult,
  apiName: "run-quality-screening",
  displayName: "Run Quality Screening",
  description: "Execute end-of-line internal-resistance and capacity-fade screening and record the defect determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningId: reqStr(),
    internalResistanceMilliOhm: reqDbl(),
    capacityFadePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLaunchCrushTestMission = defineCreateObjectAction({
  objectType: objCrushTestMission,
  apiName: "launch-crush-test-mission",
  displayName: "Launch Crush Test Mission",
  description: "Queue and initiate a robot UN 38.3 T6 mechanical crush-test simulation for a battery unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionId: reqStr(),
    targetForceKilonewtons: reqDbl(),
    missionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueSafetyTestReport = defineCreateObjectAction({
  objectType: objBatterySafetyTestReport,
  apiName: "issue-safety-test-report",
  displayName: "Issue Safety Test Report",
  description: "Finalize and issue a Battery Safety Test Report after all verification, screening, and crush-test steps pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportId: reqStr(),
    issuedAt: reqTs(),
    overallPass: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProductionPhase = defineCreateObjectAction({
  objectType: objProductionPhase,
  apiName: "advance-production-phase",
  displayName: "Advance Production Phase",
  description: "Mark the current production phase as completed and activate the next phase in the workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
