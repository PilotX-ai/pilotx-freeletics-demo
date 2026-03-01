export type IntegrationCategory =
  | "traits" | "events" | "models" | "relationships"
  | "sources" | "channels"
  | "mcps" | "skills" | "install" | "warnings";

export type TraitOrigin = "default" | "discovered" | "computed";
export type TraitType = "string" | "number" | "boolean" | "datetime" | "enum";

export interface TraitData {
  id: string;
  name: string;
  type: TraitType;
  origin: TraitOrigin;
  description: string;
  examples?: string[];
}

export interface EventProperty {
  name: string;
  type: string;
  example: string;
}

export interface EventTypeData {
  id: string;
  name: string;
  propertyCount: number;
  volume24h: number;
  lastSeen: string;
  properties: EventProperty[];
}

/* ─── Data Source Architecture ────────────────── */

export type TransportType = "HTTP" | "JDBC" | "SMTP" | "FCM" | "APNS" | "MCP" | "WEBHOOK" | "FILE";
export type Direction = "INBOUND" | "OUTBOUND" | "BIDIRECTIONAL";
export type Channel = "EMAIL" | "SMS" | "PUSH" | "ADS" | "WHATSAPP";
export type DefinitionStatus = "ALPHA" | "BETA" | "GA" | "DEPRECATED";
export type SourceState = "connected" | "error" | "paused" | "draft";
export type AccessMode = "virtual" | "direct";

export interface InputsSchemaProperty {
  type: string;
  title: string;
  description: string;
  secret?: boolean;
  placeholder?: string;
}

export interface InputsSchema {
  required: string[];
  properties: Record<string, InputsSchemaProperty>;
}

export interface DataSourceDefinition {
  id: string;
  name: string;
  slug: string;
  description: string;
  logoUrl?: string;
  transportType: TransportType;
  direction: Direction;
  channel?: Channel;
  inputsSchema: InputsSchema;
  status: DefinitionStatus;
}

export interface DataSourceData {
  id: string;
  name: string;
  description?: string;
  definitionId: string;
  state: SourceState;
  accessMode: AccessMode;
  inputs: Record<string, string>;
  lastSync?: string;
  modelCount?: number;
  recordCount?: number;
}

export interface ChannelProviderInstance {
  id: string;
  name: string;
  definitionId: string;
  dataSourceId: string;
  region?: string;
  isActive: boolean;
  stats?: { sent24h?: number; deliveryRate?: string };
}

export interface ChannelConfig {
  channel: Channel;
  label: string;
  description: string;
  providers: ChannelProviderInstance[];
}

export interface McpCapabilityData {
  name: string;
  type: "tool" | "resource" | "prompt";
  enabled: boolean;
  scope: string;
}

export interface McpServerData {
  id: string;
  name: string;
  url: string;
  isActive: boolean;
  toolCount: number;
  resourceCount: number;
  promptCount: number;
  usedBy: string[];
  capabilities: McpCapabilityData[];
}

export interface SkillData {
  id: string;
  name: string;
  description: string;
  content: string;
  usedBy: string[];
  modifiedAt: string;
}

/* ─── Models ──────────────────────────────────── */

export type ModelType = "segment" | "group" | "collection" | "single" | "person";
export type ModelState = "active" | "draft" | "archived";
export type IndexingStrategy = "none" | "searchable" | "semantic" | "hybrid";

export interface ModelPropertyData {
  name: string;
  type: string;
  required?: boolean;
}

export interface ModelData {
  id: string;
  name: string;
  type: ModelType;
  state: ModelState;
  description: string;
  propertyCount: number;
  recordCount?: number;
  dataSourceId?: string;
  sourceName?: string;
  indexingStrategy: IndexingStrategy;
  properties: ModelPropertyData[];
}

/* ─── Relationships ───────────────────────────── */

export type RelationshipType = "one_to_one" | "one_to_many" | "many_to_one";

export interface RelationshipData {
  id: string;
  name: string;
  reverseName: string;
  sourceModelName: string;
  sourceModelType: ModelType | "event";
  targetModelName: string;
  targetModelType: ModelType | "event";
  relationshipType: RelationshipType;
  sourceProperty: string;
  targetProperty: string;
  isImplicit: boolean;
  description?: string;
}

/* ─── Warnings ────────────────────────────────── */

export type WarningType = "schema" | "volume" | "unknown_event";

export interface IngestionWarning {
  id: string;
  type: WarningType;
  title: string;
  description: string;
  source: string;
  affectedCount: number;
  occurredAt: string;
  resolved: boolean;
}
