export type BillingPlanId = "free" | "pro" | "business" | "enterprise";
export type BillingInterval = "monthly" | "annual";

export type PaymentProviderId =
  | "stripe"
  | "paypal"
  | "mpesa"
  | "flutterwave"
  | "paddle";

export interface PlanDefinition {
  id: BillingPlanId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  features: string[];
  highlight?: boolean;
}

export interface Invoice {
  id: string;
  planId: BillingPlanId;
  amount: number;
  currency: string;
  provider: PaymentProviderId;
  status: "paid" | "pending";
  createdAt: string;
}

export type MarketplaceCategory =
  | "templates"
  | "ai_agents"
  | "workflow_packs"
  | "themes"
  | "project_kits"
  | "prompt_collections"
  | "automation_packs";

export interface MarketplaceProduct {
  id: string;
  title: string;
  description: string;
  category: MarketplaceCategory;
  price: number;
  rating: number;
  downloads: number;
  creatorName: string;
  version: string;
  featured?: boolean;
  trending?: boolean;
  faqs: { q: string; a: string }[];
}

export type AutomationTriggerType =
  | "task_created"
  | "goal_completed"
  | "message_received"
  | "file_uploaded"
  | "ai_request"
  | "webhook"
  | "schedule";

export type AutomationActionType =
  | "create_task"
  | "send_notification"
  | "generate_ai_response"
  | "update_record"
  | "call_api"
  | "send_email";

export interface WorkflowNode {
  id: string;
  kind: "trigger" | "action";
  type: AutomationTriggerType | AutomationActionType;
  label: string;
  x: number;
  y: number;
}

export interface WorkflowEdge {
  id: string;
  from: string;
  to: string;
}

export interface IntegrationApp {
  id: string;
  name: string;
  category: string;
  description: string;
  connected: boolean;
}

export interface WhiteLabelConfig {
  brandName: string;
  primaryColor: string;
  customDomain: string;
  logoText: string;
}

export interface SecuritySession {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
}
