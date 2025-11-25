// src/types/agent.types.ts

/**
 * ELITEA Agent data structure
 */
export interface EliteaAgentData {
    // Mandatory fields
    name: string;
    description: string;
    instructions: string;

    // Optional configuration
    model?: string; // e.g., 'gpt-4o-2024-11-20'
    temperature?: number; // 0.1 - 1.0
    topP?: number; // 0 - 1

    // Categorization
    tags?: string[];

    // Integrations
    toolkits?: string[]; // e.g., ['Jira', 'GitHub', 'Confluence']

    // Conversation features
    conversationStarters?: string[];
    welcomeMessage?: string;

    // Metadata
    id?: string;
    version?: number;
    author?: string;
    createdAt?: Date;
    updatedAt?: Date;
    status?: 'draft' | 'active' | 'archived';
    isPublic?: boolean;
    likes?: number;
}

/**
 * Agent creation request payload
 */
export interface CreateAgentRequest {
    name: string;
    description: string;
    instructions: string;
    model?: string;
    temperature?: number;
    topP?: number;
    tags?: string[];
    toolkits?: string[];
    conversationStarters?: string[];
    welcomeMessage?: string;
}

/**
 * Agent update request payload
 */
export interface UpdateAgentRequest extends Partial<CreateAgentRequest> {
    id: string;
}

/**
 * Agent API response
 */
export interface AgentResponse {
    success: boolean;
    data?: EliteaAgentData;
    error?: string;
    message?: string;
}

/**
 * Available AI models in ELITEA
 */
export type AIModel =
    | 'gpt-4o-2024-11-20'
    | 'gpt-4o-2024-08-06'
    | 'gpt-4-turbo'
    | 'gpt-3.5-turbo';

/**
 * Available toolkits in ELITEA
 */
export type ToolkitName =
    | 'Jira'
    | 'GitHub'
    | 'GitLab'
    | 'Confluence'
    | 'Browser'
    | 'TestRail'
    | 'Xray'
    | 'Zephyr Scale'
    | 'Salesforce'
    | 'SharePoint'
    | 'Custom';