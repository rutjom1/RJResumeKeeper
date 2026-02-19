'use server';
/**
 * @fileOverview A Genkit flow for generating an 'About' section and a short bio.
 *
 * - generateAboutSection - A function that handles the generation of 'About' paragraph and short bio.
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
      duration: z.string().describe('Employment duration (e.g., "Jan 2020 - Dec 2022")'),
      responsibilities: z.array(z.string()).describe('List of key responsibilities and achievements'),
    })
  ).describe('List of professional experiences'),
  education: z.array(
    z.object({
      degree: z.string().describe('Degree obtained (e.g., "Master of Science")'),
      institution: z.string().describe('Educational institution'),
      year: z.string().describe('Graduation year or period (e.g., "2021")'),
    })
  ).describe('List of educational background'),
  skills: z.array(z.string()).describe('List of professional skills (e.g., "JavaScript", "Project Management")'),
});
export type GenerateAboutSectionInput = z.infer<typeof GenerateAboutSectionInputSchema>;

const GenerateAboutSectionOutputSchema = z.object({
  aboutParagraph: z
    .string()
    .describe('An 80-120 word paragraph describing the user, summarizing their professional journey, key strengths, and career aspirations.'),
  shortBio: z
    .string()
    .describe('A 1-2 sentence short biography of the user, suitable for a quick introduction.'),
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
  prompt: `You are an expert career coach and content writer. Your task is to generate a professional 'About' section paragraph and a concise 'Short Bio' based on the provided profile details.

Generate an 'About' paragraph that is between 80 and 120 words. This paragraph should summarize the individual's professional journey, key strengths, and career aspirations, drawing insights from their experience, education, and skills. Maintain a professional, confident, and engaging tone.

Generate a 'Short Bio' that is 1-2 sentences long. This should be a very brief, impactful summary suitable for a quick introduction or a social media profile.

Here are the user's profile details:

Experience:
{{#if experience}}
{{#each experience}}
- Title: {{{title}}}, Company: {{{company}}}, Duration: {{{duration}}}
  Responsibilities:
  {{#each responsibilities}}
  - {{{this}}}
  {{/each}}
{{/each}}
{{else}}
No experience provided.
{{/if}}

Education:
{{#if education}}
{{#each education}}
- Degree: {{{degree}}}, Institution: {{{institution}}}, Year: {{{year}}}
{{/each}}
{{else}}
No education provided.
{{/if}}

Skills:
{{#if skills}}
{{#each skills}}
- {{{this}}}
{{/each}}
{{else}}
No skills provided.
{{/if}}

Please format your response as a JSON object with two fields: 'aboutParagraph' and 'shortBio'.`,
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
