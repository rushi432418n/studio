'use server';

/**
 * @fileOverview A flow that prioritizes user-submitted reports based on their criticality.
 *
 * - prioritizeUserReports - A function that analyzes user reports and prioritizes them.
 * - PrioritizeUserReportsInput - The input type for the prioritizeUserReports function.
 * - PrioritizeUserReportsOutput - The return type for the prioritizeUserReports function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PrioritizeUserReportsInputSchema = z.object({
  reportText: z
    .string()
    .describe('The text content of the user-submitted report.'),
  reportFiles: z
    .array(z.string())
    .optional()
    .describe('Array of filenames attached to the report. The content is not included, just the names.'),
});
export type PrioritizeUserReportsInput = z.infer<
  typeof PrioritizeUserReportsInputSchema
>;

const PriorityLevelSchema = z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']);

const PrioritizeUserReportsOutputSchema = z.object({
  priority: PriorityLevelSchema.describe(
    'The priority level of the report (CRITICAL, HIGH, MEDIUM, LOW).' + 
    'CRITICAL indicates immediate attention is required to prevent significant damage or loss.' +
    'HIGH indicates an urgent issue that needs to be addressed to prevent further degradation.' +
    'MEDIUM suggests a problem that should be resolved in the near future.' +
    'LOW indicates a minor issue that can be addressed as resources allow.'
  ),
  reason: z
    .string()
    .describe(
      'A brief explanation justifying the assigned priority level. Explain based on provided report text and attached files.'
    ),
});
export type PrioritizeUserReportsOutput = z.infer<
  typeof PrioritizeUserReportsOutputSchema
>;

export async function prioritizeUserReports(
  input: PrioritizeUserReportsInput
): Promise<PrioritizeUserReportsOutput> {
  return prioritizeUserReportsFlow(input);
}

const prioritizeUserReportsPrompt = ai.definePrompt({
  name: 'prioritizeUserReportsPrompt',
  input: {schema: PrioritizeUserReportsInputSchema},
  output: {schema: PrioritizeUserReportsOutputSchema},
  prompt: `You are an expert moderator responsible for prioritizing user-submitted reports about World Heritage Sites. Analyze the report text and the names of attached files (if any) to determine the urgency and impact of the reported issue. Assign a priority level (CRITICAL, HIGH, MEDIUM, LOW) and provide a brief explanation for your decision. Note that you only receive the filename, not the file content itself.

Report Text: {{{reportText}}}
Attached Filenames: {{#each reportFiles}}{{{this}}} {{/each}}

Consider the following factors when determining priority:
- Imminent threats to the site's integrity (e.g., vandalism, natural disasters).
- Potential for irreversible damage or loss of cultural/historical value.
- Impact on visitor safety and experience.
- Frequency and severity of similar reports.
- Clarity and detail of the report. A report with an attached image or video (e.g. .jpg, .mp4) might be more credible.

Ensure that the priority and reason are consistent with the provided information.`,
});

const prioritizeUserReportsFlow = ai.defineFlow(
  {
    name: 'prioritizeUserReportsFlow',
    inputSchema: PrioritizeUserReportsInputSchema,
    outputSchema: PrioritizeUserReportsOutputSchema,
  },
  async input => {
    // To save costs and complexity, we are not sending the image data to the model.
    // The model will prioritize based on text and the fact a file is present.
    const {output} = await prioritizeUserReportsPrompt(input);
    return output!;
  }
);
