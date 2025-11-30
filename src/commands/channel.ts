export interface LLMChannel {
  id: string;
  icon?: string | null;
  name: string;
  channel_type: "OpenAi";
  description?: string | null;
  api_key?: string | null;
  base_url?: string | null;
  enabled: boolean;
  created_at: string;
  updated_at: string;
  default_model: string;
  support_model: string[];
}
