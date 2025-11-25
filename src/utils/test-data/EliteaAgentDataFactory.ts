// GOAL: Generation of test data for ELITEA agents
// CONCEPT: Factory Pattern + Faker for generating realistic data
// ANALOGY: Similar to TestDataBuilder in Java, but with automatic generation

import { faker } from '@faker-js/faker';
import type { EliteaAgentData, AIModel, ToolkitName } from '../../types/agent.types';

/**
 * EliteaAgentDataFactory
 *
 * PURPOSE:
 * - Generation of test data for agents
 * - Ensuring uniqueness (timestamps, faker)
 * - Support for various scenarios (valid, invalid, edge cases)
 *
 * USAGE:
 * const agent = EliteaAgentDataFactory.createValid();
 * const invalidAgent = EliteaAgentDataFactory.createWithoutName();
 *
 * WHY FAKER?
 * - Generates realistic data (names, texts, email)
 * - Supports localization (can generate Russian names)
 * - Uniqueness: each call generates new data
 */
export class EliteaAgentDataFactory {

    /**
     * Create valid agent with all mandatory fields
     *
     * GUARANTEES:
     * - All mandatory fields are filled
     * - Data is unique (timestamp in name)
     * - Format conforms to ELITEA requirements
     *
     * USAGE IN TESTS:
     * const agent = EliteaAgentDataFactory.createValid();
     * await agentFormPage.fillCompleteForm(agent);
     */
    static createValid(): EliteaAgentData {
        // Generate unique name with timestamp
        // Timestamp guarantees uniqueness even with parallel execution
        const timestamp = Date.now();
        const uniqueName = `QA_Agent_${faker.word.adjective()}_${timestamp}`;

        return {
            // MANDATORY FIELDS
            name: uniqueName,
            description: faker.lorem.sentence({ min: 10, max: 20 }),
            instructions: faker.lorem.paragraph({ min: 3, max: 5 }),

            // OPTIONAL FIELDS - set for completeness
            model: 'gpt-4o-2024-11-20', // Latest stable model
            temperature: 0.7, // Balanced value
            topP: 0.9, // Standard value
            tags: [
                faker.helpers.arrayElement(['automation', 'testing', 'qa', 'development']),
                faker.helpers.arrayElement(['smoke', 'regression', 'e2e']),
            ],
        };
    }

    /**
     * Create agent with custom fields
     *
     * USAGE:
     * const agent = EliteaAgentDataFactory.createCustom({
     *   name: 'My Custom Agent',
     *   tags: ['custom', 'test'],
     * });
     *
     * PARTIAL TYPE:
     * - Can pass only needed fields
     * - Rest will be generated automatically
     */
    static createCustom(overrides: Partial<EliteaAgentData>): EliteaAgentData {
        // First create valid agent, then override fields
        const baseAgent = this.createValid();
        return {
            ...baseAgent,
            ...overrides,
        };
    }

    /**
     * Create agent WITHOUT name (for negative testing)
     *
     * EXPECTED BEHAVIOR:
     * - Form should show validation error
     * - Save button should be disabled or show error
     *
     * TEST CASE: TC02
     */
    static createWithoutName(): Omit<EliteaAgentData, 'name'> {
        const agent = this.createValid();
        const { name, ...agentWithoutName } = agent; // Destructuring: remove name
        return agentWithoutName;
    }

    /**
     * Create agent WITHOUT description (for negative testing)
     *
     * TEST CASE: TC02
     */
    static createWithoutDescription(): Omit<EliteaAgentData, 'description'> {
        const agent = this.createValid();
        const { description, ...agentWithoutDescription } = agent;
        return agentWithoutDescription;
    }

    /**
     * Create agent WITHOUT instructions (for negative testing)
     *
     * TEST CASE: TC02
     */
    static createWithoutInstructions(): Omit<EliteaAgentData, 'instructions'> {
        const agent = this.createValid();
        const { instructions, ...agentWithoutInstructions } = agent;
        return agentWithoutInstructions;
    }

    /**
     * Create agent with duplicate name
     *
     * USAGE:
     * const existingName = 'Already Exists Agent';
     * const duplicateAgent = EliteaAgentDataFactory.createWithDuplicateName(existingName);
     *
     * EXPECTED BEHAVIOR:
     * - System should prevent agent creation
     * - Error message "Agent with this name already exists" should appear
     *
     * TEST CASE: TC12
     */
    static createWithDuplicateName(existingName: string): EliteaAgentData {
        const agent = this.createValid();
        return {
            ...agent,
            name: existingName, // Use existing name
        };
    }

    /**
     * Create agent with edge case data
     *
     * EDGE CASES:
     * - Maximum field length
     * - Special characters
     * - Unicode characters
     * - Minimum/maximum parameter values
     *
     * USAGE:
     * const edgeCaseAgent = EliteaAgentDataFactory.createEdgeCase('max-length');
     */
    static createEdgeCase(scenario: 'max-length' | 'special-chars' | 'unicode' | 'min-values' | 'max-values'): EliteaAgentData {
        const baseAgent = this.createValid();

        switch (scenario) {
            case 'max-length':
                // Maximum length strings
                return {
                    ...baseAgent,
                    name: 'A'.repeat(100), // Assume max 100 characters
                    description: faker.lorem.sentences(50), // Very long description
                    instructions: faker.lorem.paragraphs(10), // Very long instructions
                };

            case 'special-chars':
                // Special characters
                return {
                    ...baseAgent,
                    name: `QA_Agent_!@#$%^&*()_${Date.now()}`,
                    description: 'Test with special chars: <script>alert("XSS")</script>',
                    instructions: 'Instructions with \n newlines \t tabs and "quotes"',
                };

            case 'unicode':
                // Unicode characters (Russian, Chinese, emoji)
                return {
                    ...baseAgent,
                    name: `QA_Agent_${Date.now()}`,
                    description: 'Description in Russian language with symbols: hello world!',
                    instructions: 'Instructions with unicode: hello world',
                };

            case 'min-values':
                // Minimum parameter values
                return {
                    ...baseAgent,
                    temperature: 0.1, // Minimum
                    topP: 0.0, // Minimum
                };

            case 'max-values':
                // Maximum parameter values
                return {
                    ...baseAgent,
                    temperature: 1.0, // Maximum
                    topP: 1.0, // Maximum
                };

            default:
                return baseAgent;
        }
    }

    /**
     * Create fully configured agent (all fields)
     *
     * INCLUDES:
     * - All mandatory fields
     * - All optional fields
     * - Toolkits
     * - Conversation starters
     * - Welcome message
     *
     * USAGE:
     * For tests where all form features need to be verified
     */
    static createFullyConfigured(): EliteaAgentData {
        const timestamp = Date.now();

        return {
            // Mandatory
            name: `QA_FullAgent_${faker.word.adjective()}_${timestamp}`,
            description: faker.lorem.sentences(2),
            instructions: faker.lorem.paragraphs(3),

            // AI Configuration
            model: 'gpt-4o-2024-11-20',
            temperature: 0.8,
            topP: 0.95,

            // Metadata
            tags: ['automation', 'qa', 'full-config', 'e2e'],

            // Advanced Features
            toolkits: ['Jira', 'GitHub', 'Confluence'] as ToolkitName[],
            conversationStarters: [
                'Hello, how can I help you?',
                'What would you like to test today?',
                'Show me your automation strategy',
            ],
            welcomeMessage: 'Welcome to QA Automation Agent! I can help you with test automation tasks.',
        };
    }

    /**
     * Create minimal agent (only mandatory fields)
     *
     * USAGE:
     * For tests where system needs to be verified with minimum data
     */
    static createMinimal(): EliteaAgentData {
        const timestamp = Date.now();

        return {
            name: `QA_MinimalAgent_${timestamp}`,
            description: 'Minimal agent for testing',
            instructions: 'Simple instructions for testing purposes',
        };
    }
}