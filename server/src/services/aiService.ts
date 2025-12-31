import openai from '../config/openai';
import {
    SYSTEM_PROMPT_COACH,
    CONTENT_REVIEW_PROMPT,
    IDEAS_GENERATOR_PROMPT,
    HOOK_GENERATOR_PROMPT,
} from '../ai/prompts';

export const analyzeContentService = async (content: string, context: any) => {
    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o', // or gpt-3.5-turbo if cost is a concern, but goal is quality
            messages: [
                { role: 'system', content: SYSTEM_PROMPT_COACH },
                {
                    role: 'user',
                    content: `${CONTENT_REVIEW_PROMPT}\n\nContext: ${JSON.stringify(context)}\n\nContent to Analyze:\n${content}`
                },
            ],
            response_format: { type: 'json_object' },
        });

        return JSON.parse(response.choices[0].message.content || '{}');
    } catch (error) {
        console.error('AI Analysis Error:', error);
        throw new Error('Failed to analyze content');
    }
};

export const generateIdeasService = async (niche: string, platform: string, context: any) => {
    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [
                { role: 'system', content: SYSTEM_PROMPT_COACH },
                {
                    role: 'user',
                    content: `${IDEAS_GENERATOR_PROMPT}\n\nNiche: ${niche}\nPlatform: ${platform}\nUser Context: ${JSON.stringify(context)}`
                },
            ],
            response_format: { type: 'json_object' },
        });

        return JSON.parse(response.choices[0].message.content || '{}');
    } catch (error) {
        console.error('AI Ideas Error:', error);
        throw new Error('Failed to generate ideas');
    }
};

export const generateHooksService = async (topic: string, platform: string) => {
    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [
                { role: 'system', content: SYSTEM_PROMPT_COACH },
                {
                    role: 'user',
                    content: `${HOOK_GENERATOR_PROMPT}\n\nTopic: ${topic}\nPlatform: ${platform}`
                },
            ],
            response_format: { type: 'json_object' },
        });

        return JSON.parse(response.choices[0].message.content || '{}');
    } catch (error) {
        console.error('AI Hooks Error:', error);
        throw new Error('Failed to generate hooks');
    }
};

export const analyzeViewsDroppedService = async (contentDescription: string, context: any) => {
    try {
        const { VIEWS_DROPPED_PROMPT } = await import('../ai/prompts');
        const { SYSTEM_PROMPT_COACH } = await import('../ai/prompts');

        const response = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [
                { role: 'system', content: SYSTEM_PROMPT_COACH },
                {
                    role: 'user',
                    content: `${VIEWS_DROPPED_PROMPT}\n\nUser Context: ${JSON.stringify(context)}\n\nContent Situation:\n${contentDescription}`
                },
            ],
            response_format: { type: 'json_object' },
        });

        return JSON.parse(response.choices[0].message.content || '{}');
    } catch (error) {
        console.error('AI Views Dropped Error:', error);
        throw new Error('Failed to analyze views drop');
    }
};
