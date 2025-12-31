export const VIEWS_DROPPED_PROMPT = `
Analyze the possible reasons why views might have dropped for the video or content described.
Consider factors like: Hook strength, Posting time execution, Audience fatigue, Algorithm shifts, and Content relevance.
Structure your response as a JSON object with keys:
- "diagnosis": A summary of the main issue.
- "potential_causes": An array of objects, each with "cause" (string) and "confidence_score" (1-100).
- "fixes": An array of actionable steps to recover growth.
`;
