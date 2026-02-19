
'use server';
/**
 * @fileOverview A Genkit flow for generating an 'About' section, short bio, and career improvement questions.
 *
 * - generateAboutSection - A function that handles the generation of 'About' paragraph, short bio, and suggestions.
 * - GenerateAboutSectionInput - The input type for the generateAboutSection function.
 * - GenerateAboutSectionOutput - The return type for the generateAboutSection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAboutSectionInputSchema = z.object({
  experience: z.array(
    z.object({
      title: z.string().describe('Job title'),
      company: z.string().describe('Company name'),
      duration: z.string().describe('Employment duration'),
      responsibilities: z.array(z.string()).describe('List of key responsibilities'),
    })
  ).describe('List of professional experiences'),
  education: z.array(
    z.object({
      degree: z.string().describe('Degree obtained'),
      institution: z.string().describe('Educational institution'),
      year: z.string().describe('Graduation year'),
    })
  ).describe('List of educational background'),
  skills: z.array(z.string()).describe('List of professional skills'),
  targetOccupation: z.string().optional().describe('The specific job role the user is aiming for'),
});
export type GenerateAboutSectionInput = z.infer<typeof GenerateAboutSectionInputSchema>;

const GenerateAboutSectionOutputSchema = z.object({
  aboutParagraph: z
    .string()
    .describe('An 80-120 word paragraph summarizing professional journey and aspirations.'),
  shortBio: z
    .string()
    .describe('A 1-2 sentence impact bio.'),
  suggestions: z
    .array(z.string())
    .describe('A list of 3-5 specific questions or suggestions to improve the resume for the target occupation.'),
});
export type GenerateAboutSectionOutput = z.infer<typeof GenerateAboutSectionOutputSchema>;

export async function generateAboutSection(
  input: GenerateAboutSectionInput
): Promise<GenerateAboutSectionOutput> {
  return generateAboutSectionFlow(input);
}

const generateAboutSectionPrompt = ai.definePrompt({
  name: 'generateAboutSectionPrompt',
  input: {schema: GenerateAboutSectionInputSchema},
  output: {schema: GenerateAboutSectionOutputSchema},
  prompt: `You are an expert career coach and professional writer. Your goal is to help the user build a powerful resume summary and provide actionable advice.

Target Occupation: {{#if targetOccupation}}{{{targetOccupation}}}{{else}}General Professional{{/if}}

1. Generate an 'About' paragraph (80-120 words) that summarizes their journey. If a Target Occupation is provided, tailor the keywords and tone to that specific industry.
2. Generate a 1-2 sentence 'Short Bio' for their profile card.
3. Provide 3-5 'Career Improvement Questions'. These should be specific questions the user should answer to "change" or improve their experience/projects/skills sections to better align with the Target Occupation.

User Details:
Experience:
{{#each experience}}
- {{{title}}} at {{{company}}} ({{{duration}}})
  Responsibilities: {{#each responsibilities}}- {{{this}}} {{/each}}
{{/each}}

Skills: {{{skills}}}

Education:
{{#each education}}
- {{{degree}}}, {{{institution}}} ({{{year}}})
{{/each}}

Please return as JSON with 'aboutParagraph', 'shortBio', and 'suggestions'.`,
});

const generateAboutSectionFlow = ai.defineFlow(
  {
    name: 'generateAboutSectionFlow',
    inputSchema: GenerateAboutSectionInputSchema,
    outputSchema: GenerateAboutSectionOutputSchema,
  },
  async input => {
    const {output} = await generateAboutSectionPrompt(input);
    return output!;
  }
);
