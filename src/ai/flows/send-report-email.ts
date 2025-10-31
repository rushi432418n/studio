'use server';

/**
 * @fileOverview A flow that sends an email notification for a user report.
 *
 * - sendReportEmail - A function that sends an email with the report details.
 * - SendReportEmailInput - The input type for the sendReportEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const SendReportEmailInputSchema = z.object({
  recipient: z.string().email().describe('The email address of the recipient.'),
  siteName: z.string().describe('The name of the heritage site.'),
  reportText: z.string().describe('The content of the user report.'),
  priority: z.string().describe('The priority of the report.'),
  reason: z.string().describe('The reason for the priority.'),
});
export type SendReportEmailInput = z.infer<typeof SendReportEmailInputSchema>;

export async function sendReportEmail(
  input: SendReportEmailInput
): Promise<void> {
  await sendReportEmailFlow(input);
}

const sendReportEmailFlow = ai.defineFlow(
  {
    name: 'sendReportEmailFlow',
    inputSchema: SendReportEmailInputSchema,
    outputSchema: z.void(),
  },
  async (input) => {
    const { recipient, siteName, reportText, priority, reason } = input;

    await ai.generate({
      prompt: `
        You are an email dispatch service. Send the following email:
        To: ${recipient}
        Subject: New Heritage Watch Report for ${siteName} [Priority: ${priority}]

        A new report has been submitted for ${siteName}.

        Priority: ${priority}
        Reason: ${reason}

        Report Details:
        "${reportText}"

        Please review this report in the dashboard.
      `,
      model: 'googleai/gemini-2.5-flash',
    });
  }
);
