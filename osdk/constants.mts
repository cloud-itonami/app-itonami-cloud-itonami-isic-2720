export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2720" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-272-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamibatterymanufacture" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2720" as const;
export const ONTOLOGY_DISPLAY_NAME = "Battery Cell/Pack Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for lithium-ion battery cell/pack batch intake, safety-certification evidence verification, end-of-line quality screening, robot crush-test simulation, and Battery Safety Test Report issuance" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-battery-manufacture-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CellBatch": "entityId",
  "SafetyCertificationEvidence": "entityId",
  "QualityScreeningResult": "entityId",
  "CrushTestMission": "entityId",
  "BatterySafetyTestReport": "entityId",
  "ProductionPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-cell-batch": {
    "objectType": "CellBatch",
    "primaryKey": "entityId"
  },
  "verify-certification-evidence": {
    "objectType": "SafetyCertificationEvidence",
    "primaryKey": "entityId"
  },
  "run-quality-screening": {
    "objectType": "QualityScreeningResult",
    "primaryKey": "entityId"
  },
  "launch-crush-test-mission": {
    "objectType": "CrushTestMission",
    "primaryKey": "entityId"
  },
  "issue-safety-test-report": {
    "objectType": "BatterySafetyTestReport",
    "primaryKey": "entityId"
  },
  "advance-production-phase": {
    "objectType": "ProductionPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
