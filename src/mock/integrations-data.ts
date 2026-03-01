import type {
  TraitData,
  EventTypeData,
  DataSourceDefinition,
  DataSourceData,
  ChannelConfig,
  McpServerData,
  SkillData,
  IngestionWarning,
  ModelData,
  RelationshipData,
} from "../types/integrations";

/* ─── Traits ─────────────────────────────────────── */

export const TRAITS: TraitData[] = [
  { id: "t1", name: "email", type: "string", origin: "default", description: "Primary email address" },
  { id: "t2", name: "full_name", type: "string", origin: "default", description: "Display name" },
  { id: "t3", name: "phone", type: "string", origin: "default", description: "Phone number" },
  { id: "t4", name: "signup_date", type: "datetime", origin: "default", description: "Account creation date" },
  { id: "t5", name: "plan_tier", type: "enum", origin: "discovered", description: "Current subscription tier", examples: ["free", "starter", "pro", "enterprise"] },
  { id: "t6", name: "last_active", type: "datetime", origin: "discovered", description: "Last recorded activity timestamp" },
  { id: "t7", name: "country", type: "string", origin: "discovered", description: "Country from IP geolocation" },
  { id: "t8", name: "city", type: "string", origin: "discovered", description: "City from IP geolocation" },
  { id: "t9", name: "device_type", type: "string", origin: "discovered", description: "Primary device: iOS, Android, or Web", examples: ["iOS", "Android", "Web"] },
  { id: "t10", name: "browser", type: "string", origin: "discovered", description: "Primary browser detected" },
  { id: "t11", name: "referral_source", type: "string", origin: "discovered", description: "Acquisition source or UTM campaign" },
  { id: "t12", name: "company_name", type: "string", origin: "default", description: "Organization name (B2B)" },
  { id: "t13", name: "ltv", type: "number", origin: "computed", description: "Lifetime value in USD" },
  { id: "t14", name: "engagement_score", type: "number", origin: "computed", description: "Composite engagement score (0-100)" },
  { id: "t15", name: "churn_probability", type: "number", origin: "computed", description: "30-day churn likelihood (0-1)" },
  { id: "t16", name: "days_since_active", type: "number", origin: "computed", description: "Days since last activity" },
  { id: "t17", name: "weekly_sessions", type: "number", origin: "computed", description: "Average sessions per week (rolling 28d)" },
  { id: "t18", name: "feature_adoption_rate", type: "number", origin: "computed", description: "Percentage of core features used" },
  { id: "t19", name: "total_purchases", type: "number", origin: "discovered", description: "Cumulative purchase count" },
  { id: "t20", name: "preferred_channel", type: "string", origin: "computed", description: "Highest-engagement communication channel" },
  { id: "t21", name: "language", type: "string", origin: "discovered", description: "Detected browser language" },
  { id: "t22", name: "timezone", type: "string", origin: "discovered", description: "IANA timezone from client" },
  { id: "t23", name: "account_age_days", type: "number", origin: "computed", description: "Days since signup" },
  { id: "t24", name: "nps_score", type: "number", origin: "discovered", description: "Last NPS survey response" },
];

/* ─── Events ─────────────────────────────────────── */

export const EVENTS: EventTypeData[] = [
  {
    id: "e1", name: "page_viewed", propertyCount: 6, volume24h: 12340, lastSeen: "2m ago",
    properties: [
      { name: "url", type: "string", example: "/dashboard" },
      { name: "title", type: "string", example: "Dashboard" },
      { name: "referrer", type: "string", example: "/settings" },
      { name: "duration_ms", type: "number", example: "4200" },
      { name: "device", type: "string", example: "desktop" },
      { name: "session_id", type: "string", example: "sess_abc123" },
    ],
  },
  {
    id: "e2", name: "button_clicked", propertyCount: 4, volume24h: 3210, lastSeen: "5m ago",
    properties: [
      { name: "button_id", type: "string", example: "cta-upgrade" },
      { name: "page", type: "string", example: "/pricing" },
      { name: "label", type: "string", example: "Upgrade Now" },
      { name: "variant", type: "string", example: "B" },
    ],
  },
  {
    id: "e3", name: "purchase_made", propertyCount: 8, volume24h: 456, lastSeen: "12m ago",
    properties: [
      { name: "product", type: "string", example: "Pro Plan" },
      { name: "amount", type: "number", example: "99.00" },
      { name: "currency", type: "string", example: "USD" },
      { name: "payment_method", type: "string", example: "card" },
      { name: "coupon", type: "string", example: "SAVE20" },
      { name: "is_renewal", type: "boolean", example: "false" },
      { name: "plan_interval", type: "string", example: "monthly" },
      { name: "previous_plan", type: "string", example: "Free" },
    ],
  },
  {
    id: "e4", name: "signup_completed", propertyCount: 5, volume24h: 128, lastSeen: "34m ago",
    properties: [
      { name: "method", type: "string", example: "google_oauth" },
      { name: "referral_code", type: "string", example: "REF_xyz" },
      { name: "utm_source", type: "string", example: "tiktok" },
      { name: "utm_campaign", type: "string", example: "spring_launch" },
      { name: "device", type: "string", example: "mobile" },
    ],
  },
  {
    id: "e5", name: "email_opened", propertyCount: 3, volume24h: 1892, lastSeen: "1m ago",
    properties: [
      { name: "campaign_id", type: "string", example: "camp_upsell_v2" },
      { name: "subject", type: "string", example: "Unlock Premium Features" },
      { name: "variant", type: "string", example: "A" },
    ],
  },
  {
    id: "e6", name: "feature_used", propertyCount: 5, volume24h: 2100, lastSeen: "8m ago",
    properties: [
      { name: "feature", type: "string", example: "export_csv" },
      { name: "module", type: "string", example: "analytics" },
      { name: "duration_ms", type: "number", example: "1200" },
      { name: "is_first_use", type: "boolean", example: "true" },
      { name: "plan_required", type: "string", example: "pro" },
    ],
  },
  {
    id: "e7", name: "session_started", propertyCount: 4, volume24h: 8920, lastSeen: "<1m ago",
    properties: [
      { name: "session_id", type: "string", example: "sess_def456" },
      { name: "device", type: "string", example: "mobile" },
      { name: "os", type: "string", example: "iOS 18.2" },
      { name: "app_version", type: "string", example: "3.4.1" },
    ],
  },
  {
    id: "e8", name: "cart_abandoned", propertyCount: 6, volume24h: 234, lastSeen: "22m ago",
    properties: [
      { name: "cart_value", type: "number", example: "149.00" },
      { name: "item_count", type: "number", example: "2" },
      { name: "last_item", type: "string", example: "Pro Plan Annual" },
      { name: "time_in_cart_ms", type: "number", example: "180000" },
      { name: "exit_page", type: "string", example: "/checkout" },
      { name: "has_coupon", type: "boolean", example: "false" },
    ],
  },
];

/* ─── Models ─────────────────────────────────────── */

export const MODELS: ModelData[] = [
  {
    id: "m1", name: "Orders", type: "collection", state: "active",
    description: "Customer purchase orders synced from production database",
    propertyCount: 7, recordCount: 45_300,
    dataSourceId: "ds1", sourceName: "Prod Postgres",
    indexingStrategy: "searchable",
    properties: [
      { name: "order_id", type: "string", required: true },
      { name: "amount", type: "number", required: true },
      { name: "currency", type: "string" },
      { name: "status", type: "string" },
      { name: "product", type: "string" },
      { name: "created_at", type: "datetime" },
      { name: "person_id", type: "string", required: true },
    ],
  },
  {
    id: "m2", name: "Support Tickets", type: "collection", state: "active",
    description: "Customer support interactions from Zendesk",
    propertyCount: 6, recordCount: 12_800,
    dataSourceId: "ds1", sourceName: "Prod Postgres",
    indexingStrategy: "semantic",
    properties: [
      { name: "ticket_id", type: "string", required: true },
      { name: "subject", type: "string", required: true },
      { name: "body", type: "string" },
      { name: "priority", type: "string" },
      { name: "status", type: "string" },
      { name: "person_id", type: "string", required: true },
    ],
  },
  {
    id: "m3", name: "Product Catalog", type: "collection", state: "active",
    description: "SKU and pricing data uploaded via CSV",
    propertyCount: 4, recordCount: 340,
    dataSourceId: "ds3", sourceName: "User Uploads",
    indexingStrategy: "searchable",
    properties: [
      { name: "sku", type: "string", required: true },
      { name: "name", type: "string", required: true },
      { name: "price", type: "number" },
      { name: "category", type: "string" },
    ],
  },
  {
    id: "m4", name: "Pricing Config", type: "single", state: "active",
    description: "Current pricing tiers and feature gates",
    propertyCount: 5, recordCount: 1,
    indexingStrategy: "none",
    properties: [
      { name: "tier_name", type: "string", required: true },
      { name: "monthly_price", type: "number" },
      { name: "annual_price", type: "number" },
      { name: "features", type: "string" },
      { name: "max_seats", type: "number" },
    ],
  },
  {
    id: "m5", name: "Leads", type: "person", state: "draft",
    description: "Prospective customers imported from marketing campaigns",
    propertyCount: 5, recordCount: 2_100,
    dataSourceId: "ds2", sourceName: "BigQuery DWH",
    indexingStrategy: "searchable",
    properties: [
      { name: "email", type: "string", required: true },
      { name: "name", type: "string" },
      { name: "company", type: "string" },
      { name: "source_campaign", type: "string" },
      { name: "lead_score", type: "number" },
    ],
  },
];

/* ─── Relationships ──────────────────────────────── */

export const RELATIONSHIPS: RelationshipData[] = [
  {
    id: "r1", name: "orders", reverseName: "customer",
    sourceModelName: "Person", sourceModelType: "person",
    targetModelName: "Orders", targetModelType: "collection",
    relationshipType: "one_to_many",
    sourceProperty: "id", targetProperty: "person_id",
    isImplicit: false, description: "A person's purchase history",
  },
  {
    id: "r2", name: "tickets", reverseName: "requester",
    sourceModelName: "Person", sourceModelType: "person",
    targetModelName: "Support Tickets", targetModelType: "collection",
    relationshipType: "one_to_many",
    sourceProperty: "id", targetProperty: "person_id",
    isImplicit: false, description: "Support tickets filed by a person",
  },
  {
    id: "r3", name: "order_items", reverseName: "order",
    sourceModelName: "Orders", sourceModelType: "collection",
    targetModelName: "Product Catalog", targetModelType: "collection",
    relationshipType: "many_to_one",
    sourceProperty: "product", targetProperty: "sku",
    isImplicit: false, description: "Product referenced in an order",
  },
];

/* ─── Definitions (catalog) ──────────────────────── */

export const DEFINITIONS: DataSourceDefinition[] = [
  // Inbound
  {
    id: "postgres-jdbc", name: "PostgreSQL", slug: "postgres-jdbc",
    description: "Connect to a PostgreSQL database via JDBC",
    transportType: "JDBC", direction: "INBOUND", status: "GA",
    inputsSchema: {
      required: ["host", "port", "database", "username", "password"],
      properties: {
        host: { type: "string", title: "Host", description: "Database host", placeholder: "db.example.com" },
        port: { type: "string", title: "Port", description: "Database port", placeholder: "5432" },
        database: { type: "string", title: "Database", description: "Database name", placeholder: "pilotx_prod" },
        username: { type: "string", title: "Username", description: "DB username", placeholder: "readonly_user" },
        password: { type: "string", title: "Password", description: "DB password", secret: true, placeholder: "" },
      },
    },
  },
  {
    id: "bigquery-jdbc", name: "BigQuery", slug: "bigquery-jdbc",
    description: "Connect to Google BigQuery via JDBC",
    transportType: "JDBC", direction: "INBOUND", status: "GA",
    inputsSchema: {
      required: ["project_id", "dataset", "credentials_json"],
      properties: {
        project_id: { type: "string", title: "Project ID", description: "GCP project ID", placeholder: "my-project-123" },
        dataset: { type: "string", title: "Dataset", description: "BigQuery dataset", placeholder: "analytics" },
        credentials_json: { type: "string", title: "Service Account Key", description: "JSON key file contents", secret: true, placeholder: "" },
      },
    },
  },
  {
    id: "snowflake-jdbc", name: "Snowflake", slug: "snowflake-jdbc",
    description: "Connect to Snowflake data warehouse",
    transportType: "JDBC", direction: "INBOUND", status: "GA",
    inputsSchema: {
      required: ["account", "warehouse", "database", "username", "password"],
      properties: {
        account: { type: "string", title: "Account", description: "Snowflake account identifier", placeholder: "xy12345.us-east-1" },
        warehouse: { type: "string", title: "Warehouse", description: "Compute warehouse", placeholder: "COMPUTE_WH" },
        database: { type: "string", title: "Database", description: "Database name", placeholder: "ANALYTICS" },
        username: { type: "string", title: "Username", description: "Snowflake username", placeholder: "readonly_user" },
        password: { type: "string", title: "Password", description: "Snowflake password", secret: true, placeholder: "" },
      },
    },
  },
  {
    id: "mysql-jdbc", name: "MySQL", slug: "mysql-jdbc",
    description: "Connect to a MySQL database via JDBC",
    transportType: "JDBC", direction: "INBOUND", status: "GA",
    inputsSchema: {
      required: ["host", "port", "database", "username", "password"],
      properties: {
        host: { type: "string", title: "Host", description: "Database host", placeholder: "mysql.example.com" },
        port: { type: "string", title: "Port", description: "Database port", placeholder: "3306" },
        database: { type: "string", title: "Database", description: "Database name", placeholder: "app_db" },
        username: { type: "string", title: "Username", description: "DB username", placeholder: "readonly_user" },
        password: { type: "string", title: "Password", description: "DB password", secret: true, placeholder: "" },
      },
    },
  },
  {
    id: "mixpanel-webhook", name: "Mixpanel", slug: "mixpanel-webhook",
    description: "Receive events from Mixpanel via webhook",
    transportType: "WEBHOOK", direction: "INBOUND", status: "GA",
    inputsSchema: {
      required: ["api_secret"],
      properties: {
        api_secret: { type: "string", title: "API Secret", description: "Mixpanel project API secret", secret: true, placeholder: "" },
      },
    },
  },
  {
    id: "customerio-webhook", name: "Customer.io", slug: "customerio-webhook",
    description: "Receive events from Customer.io via webhook",
    transportType: "WEBHOOK", direction: "INBOUND", status: "BETA",
    inputsSchema: {
      required: ["site_id", "api_key"],
      properties: {
        site_id: { type: "string", title: "Site ID", description: "Customer.io site ID", placeholder: "abc123" },
        api_key: { type: "string", title: "API Key", description: "Customer.io API key", secret: true, placeholder: "" },
      },
    },
  },
  {
    id: "segment-webhook", name: "Segment", slug: "segment-webhook",
    description: "Receive events from Segment as a destination",
    transportType: "WEBHOOK", direction: "INBOUND", status: "GA",
    inputsSchema: {
      required: ["write_key"],
      properties: {
        write_key: { type: "string", title: "Write Key", description: "Segment source write key", secret: true, placeholder: "" },
      },
    },
  },
  {
    id: "csv-upload", name: "CSV Upload", slug: "csv-upload",
    description: "Upload data via CSV files",
    transportType: "FILE", direction: "INBOUND", status: "GA",
    inputsSchema: {
      required: [],
      properties: {},
    },
  },
  // Outbound (with channel)
  {
    id: "twilio-sms", name: "Twilio SMS", slug: "twilio-sms",
    description: "Send SMS messages via Twilio",
    transportType: "HTTP", direction: "OUTBOUND", channel: "SMS", status: "GA",
    inputsSchema: {
      required: ["account_sid", "auth_token", "from_number"],
      properties: {
        account_sid: { type: "string", title: "Account SID", description: "Twilio account SID", placeholder: "ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" },
        auth_token: { type: "string", title: "Auth Token", description: "Twilio auth token", secret: true, placeholder: "" },
        from_number: { type: "string", title: "From Number", description: "Sender phone number", placeholder: "+1234567890" },
      },
    },
  },
  {
    id: "vonage-sms", name: "Vonage SMS", slug: "vonage-sms",
    description: "Send SMS messages via Vonage (Nexmo)",
    transportType: "HTTP", direction: "OUTBOUND", channel: "SMS", status: "BETA",
    inputsSchema: {
      required: ["api_key", "api_secret", "from_number"],
      properties: {
        api_key: { type: "string", title: "API Key", description: "Vonage API key", placeholder: "" },
        api_secret: { type: "string", title: "API Secret", description: "Vonage API secret", secret: true, placeholder: "" },
        from_number: { type: "string", title: "From Number", description: "Sender number or name", placeholder: "+1234567890" },
      },
    },
  },
  {
    id: "sendgrid-email", name: "SendGrid", slug: "sendgrid-email",
    description: "Send emails via SendGrid",
    transportType: "HTTP", direction: "OUTBOUND", channel: "EMAIL", status: "GA",
    inputsSchema: {
      required: ["api_key", "from_email"],
      properties: {
        api_key: { type: "string", title: "API Key", description: "SendGrid API key", secret: true, placeholder: "" },
        from_email: { type: "string", title: "From Email", description: "Default sender email", placeholder: "hello@example.com" },
        from_name: { type: "string", title: "From Name", description: "Default sender name", placeholder: "PilotX" },
      },
    },
  },
  {
    id: "smtp-email", name: "Custom SMTP", slug: "smtp-email",
    description: "Send emails via custom SMTP server",
    transportType: "SMTP", direction: "OUTBOUND", channel: "EMAIL", status: "GA",
    inputsSchema: {
      required: ["host", "port", "username", "password", "from_email"],
      properties: {
        host: { type: "string", title: "SMTP Host", description: "SMTP server hostname", placeholder: "smtp.example.com" },
        port: { type: "string", title: "Port", description: "SMTP port", placeholder: "587" },
        username: { type: "string", title: "Username", description: "SMTP username", placeholder: "user@example.com" },
        password: { type: "string", title: "Password", description: "SMTP password", secret: true, placeholder: "" },
        from_email: { type: "string", title: "From Email", description: "Sender email address", placeholder: "hello@example.com" },
      },
    },
  },
  {
    id: "fcm-push", name: "Firebase Cloud Messaging", slug: "fcm-push",
    description: "Send push notifications via FCM",
    transportType: "FCM", direction: "OUTBOUND", channel: "PUSH", status: "GA",
    inputsSchema: {
      required: ["service_account_json"],
      properties: {
        service_account_json: { type: "string", title: "Service Account Key", description: "Firebase service account JSON", secret: true, placeholder: "" },
      },
    },
  },
  {
    id: "apns-push", name: "Apple Push Notification", slug: "apns-push",
    description: "Send push notifications via APNS",
    transportType: "APNS", direction: "OUTBOUND", channel: "PUSH", status: "GA",
    inputsSchema: {
      required: ["key_id", "team_id", "bundle_id", "private_key"],
      properties: {
        key_id: { type: "string", title: "Key ID", description: "APNS key identifier", placeholder: "ABC123DEFG" },
        team_id: { type: "string", title: "Team ID", description: "Apple Developer Team ID", placeholder: "9876543210" },
        bundle_id: { type: "string", title: "Bundle ID", description: "App bundle identifier", placeholder: "com.example.app" },
        private_key: { type: "string", title: "Private Key", description: "APNS private key (.p8)", secret: true, placeholder: "" },
      },
    },
  },
  {
    id: "meta-ads", name: "Meta Ads", slug: "meta-ads",
    description: "Sync audiences to Meta Ads Manager",
    transportType: "HTTP", direction: "OUTBOUND", channel: "ADS", status: "BETA",
    inputsSchema: {
      required: ["access_token", "ad_account_id"],
      properties: {
        access_token: { type: "string", title: "Access Token", description: "Meta Marketing API access token", secret: true, placeholder: "" },
        ad_account_id: { type: "string", title: "Ad Account ID", description: "Meta ad account ID", placeholder: "act_123456789" },
      },
    },
  },
  {
    id: "whatsapp-business", name: "WhatsApp Business", slug: "whatsapp-business",
    description: "Send messages via WhatsApp Business API",
    transportType: "HTTP", direction: "OUTBOUND", channel: "WHATSAPP", status: "BETA",
    inputsSchema: {
      required: ["phone_number_id", "access_token"],
      properties: {
        phone_number_id: { type: "string", title: "Phone Number ID", description: "WhatsApp phone number ID", placeholder: "123456789012345" },
        access_token: { type: "string", title: "Access Token", description: "WhatsApp Business API token", secret: true, placeholder: "" },
      },
    },
  },
];

/* ─── Data Sources (configured instances) ────────── */

export const DATA_SOURCES: DataSourceData[] = [
  {
    id: "ds1", name: "Prod Postgres", definitionId: "postgres-jdbc", state: "connected",
    accessMode: "virtual", description: "Main production database (read replica)",
    inputs: { host: "db.prod.example.com", port: "5432", database: "pilotx_prod", username: "readonly_user" },
    modelCount: 3, lastSync: "2m ago",
  },
  {
    id: "ds2", name: "BigQuery DWH", definitionId: "bigquery-jdbc", state: "connected",
    accessMode: "direct", description: "Data warehouse with historical analytics",
    inputs: { project_id: "pilotx-analytics", dataset: "production" },
    recordCount: 1_200_000, lastSync: "1h ago",
  },
  {
    id: "ds3", name: "User Uploads", definitionId: "csv-upload", state: "connected",
    accessMode: "direct", description: "Manually uploaded CSV data",
    inputs: {},
    recordCount: 340, lastSync: "3d ago",
  },
  {
    id: "ds4", name: "Twilio SMS", definitionId: "twilio-sms", state: "connected",
    accessMode: "direct", description: "SMS delivery via Twilio",
    inputs: { account_sid: "AC••••••••", from_number: "+14155551234" },
    lastSync: "5m ago",
  },
  {
    id: "ds5", name: "SendGrid", definitionId: "sendgrid-email", state: "connected",
    accessMode: "direct", description: "Email delivery via SendGrid",
    inputs: { from_email: "hello@acme.com", from_name: "Acme" },
    lastSync: "1m ago",
  },
  {
    id: "ds6", name: "Meta Ads", definitionId: "meta-ads", state: "draft",
    accessMode: "direct", description: "Audience sync to Meta Ads",
    inputs: { ad_account_id: "act_987654321" },
  },
];

/* ─── Channel Configs ──────────────────────────────── */

export const CHANNEL_CONFIGS: ChannelConfig[] = [
  {
    channel: "SMS", label: "SMS", description: "Text messages to mobile phones",
    providers: [
      {
        id: "cp1", name: "Twilio US", definitionId: "twilio-sms", dataSourceId: "ds4",
        region: "US", isActive: true, stats: { sent24h: 980, deliveryRate: "97.8%" },
      },
      {
        id: "cp2", name: "Twilio UK", definitionId: "twilio-sms", dataSourceId: "ds4",
        region: "UK", isActive: true, stats: { sent24h: 250, deliveryRate: "95.4%" },
      },
    ],
  },
  {
    channel: "EMAIL", label: "Email", description: "Transactional and marketing emails",
    providers: [
      {
        id: "cp3", name: "SendGrid", definitionId: "sendgrid-email", dataSourceId: "ds5",
        isActive: true, stats: { sent24h: 8_450, deliveryRate: "99.1%" },
      },
    ],
  },
  {
    channel: "PUSH", label: "Push Notifications", description: "Mobile and web push notifications",
    providers: [],
  },
  {
    channel: "ADS", label: "Ads", description: "Audience sync to ad platforms",
    providers: [],
  },
  {
    channel: "WHATSAPP", label: "WhatsApp", description: "WhatsApp Business messaging",
    providers: [],
  },
];

/* ─── MCPs ───────────────────────────────────────── */

export const MCP_SERVERS: McpServerData[] = [
  {
    id: "mcp1", name: "Google Calendar", url: "calendar.mcp.pilotx.io",
    isActive: true, toolCount: 3, resourceCount: 2, promptCount: 0,
    usedBy: ["Upsell Premium Features", "Onboarding Activation"],
    capabilities: [
      { name: "get_calendar_events", type: "tool", enabled: true, scope: "All pilots" },
      { name: "create_event", type: "tool", enabled: true, scope: "Upsell Premium only" },
      { name: "delete_event", type: "tool", enabled: false, scope: "Disabled" },
      { name: "upcoming_events", type: "resource", enabled: true, scope: "All pilots" },
      { name: "calendar_settings", type: "resource", enabled: true, scope: "All pilots" },
    ],
  },
  {
    id: "mcp2", name: "Salesforce CRM", url: "sf.mcp.pilotx.io",
    isActive: true, toolCount: 5, resourceCount: 4, promptCount: 1,
    usedBy: ["Win-back Dormant Users"],
    capabilities: [
      { name: "get_contact", type: "tool", enabled: true, scope: "All pilots" },
      { name: "update_contact", type: "tool", enabled: true, scope: "Win-back only" },
      { name: "create_opportunity", type: "tool", enabled: true, scope: "All pilots" },
      { name: "log_activity", type: "tool", enabled: true, scope: "All pilots" },
      { name: "search_accounts", type: "tool", enabled: true, scope: "All pilots" },
      { name: "contact_details", type: "resource", enabled: true, scope: "All pilots" },
      { name: "opportunity_pipeline", type: "resource", enabled: true, scope: "All pilots" },
      { name: "activity_feed", type: "resource", enabled: true, scope: "All pilots" },
      { name: "account_summary", type: "resource", enabled: true, scope: "All pilots" },
      { name: "outreach_template", type: "prompt", enabled: true, scope: "Win-back only" },
    ],
  },
];

/* ─── Skills ─────────────────────────────────────── */

export const SKILLS: SkillData[] = [
  {
    id: "sk1", name: "Find next sales meeting",
    description: "Searches calendar for upcoming sales meetings and prepares a brief with context from CRM and recent interactions.",
    content: "# Find Next Sales Meeting\n\nSearch the user's Google Calendar for the next meeting tagged as \"sales\" or containing keywords like \"demo\", \"discovery\", \"proposal\". For each meeting found:\n\n1. Pull the attendee list and match against CRM contacts\n2. Summarize recent interactions with each attendee\n3. Highlight any open opportunities or pending proposals\n4. Note the meeting agenda if available\n\nReturn a structured brief with meeting time, attendees, context, and suggested talking points.",
    usedBy: ["Upsell Premium Features"],
    modifiedAt: "2d ago",
  },
  {
    id: "sk2", name: "Research customer opportunity",
    description: "Pulls CRM data and recent interactions to build a customer opportunity brief.",
    content: "# Research Customer Opportunity\n\nGiven a customer identifier (email or account name):\n\n1. Fetch their complete profile from the CRM\n2. Pull engagement history from the past 90 days\n3. Identify upsell signals: feature usage approaching plan limits, team size growth, support tickets about premium features\n4. Calculate a propensity-to-upgrade score based on behavioral signals\n\nOutput a structured brief with customer summary, engagement trends, upsell signals, and recommended approach.",
    usedBy: ["Win-back Dormant Users"],
    modifiedAt: "5d ago",
  },
  {
    id: "sk3", name: "Consider pricing proposals",
    description: "Analyzes customer's plan usage and suggests optimal pricing tier changes.",
    content: "# Consider Pricing Proposals\n\nAnalyze the customer's current plan and usage patterns:\n\n1. Compare current plan features vs. actual usage\n2. Identify features the customer would benefit from but doesn't have access to\n3. Calculate potential revenue impact of different tier recommendations\n4. Factor in competitive pricing intelligence if available\n\nReturn 2-3 pricing proposals ranked by likelihood of acceptance, including estimated revenue impact and customer value proposition.",
    usedBy: ["Upsell Premium Features"],
    modifiedAt: "1w ago",
  },
  {
    id: "sk4", name: "Check salesperson availability",
    description: "Queries team calendars to find available slots for customer meetings.",
    content: "# Check Salesperson Availability\n\nGiven a target timeframe and optional salesperson preference:\n\n1. Query all sales team calendars for open slots\n2. Filter by timezone compatibility with the customer\n3. Prefer slots that align with the customer's historically active hours\n4. Return top 3 available slots with the salesperson's name and calendar link",
    usedBy: ["Upsell Premium Features", "Win-back Dormant Users", "Onboarding Activation"],
    modifiedAt: "1w ago",
  },
];

/* ─── Ingestion Warnings ─────────────────────────── */

export const WARNINGS: IngestionWarning[] = [
  {
    id: "w1", type: "schema", title: "Schema mismatch on \"purchase_made\"",
    description: "Field \"amount\" received as string, expected number. 23 events affected in the last hour.",
    source: "Web SDK", affectedCount: 23, occurredAt: "2h ago", resolved: false,
  },
  {
    id: "w2", type: "unknown_event", title: "Unknown event type \"user_logout\"",
    description: "New event type auto-discovered. Review and confirm the schema before it is indexed.",
    source: "Backend API", affectedCount: 1204, occurredAt: "6h ago", resolved: false,
  },
  {
    id: "w3", type: "volume", title: "Volume spike on \"page_viewed\"",
    description: "3.2x normal volume detected. Possible bot traffic or crawler activity. 45,000 events received in 1 hour.",
    source: "Web SDK", affectedCount: 45000, occurredAt: "12h ago", resolved: false,
  },
];

/* ─── Summary counts (for sidebar badges) ────────── */

export const INTEGRATION_COUNTS = {
  traits: TRAITS.length,
  events: EVENTS.length,
  models: MODELS.length,
  relationships: RELATIONSHIPS.length,
  sources: DATA_SOURCES.length,
  channels: `${CHANNEL_CONFIGS.filter((c) => c.providers.length > 0).length}/${CHANNEL_CONFIGS.length}`,
  mcps: MCP_SERVERS.length,
  skills: SKILLS.length,
  warnings: WARNINGS.filter((w) => !w.resolved).length,
};
