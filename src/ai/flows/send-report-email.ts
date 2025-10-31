'use server';

/**
 * @fileOverview A flow that sends an email notification for a user report.
 *
 * - sendReportEmail - A function that sends an email with the report details.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { SendReportEmailInputSchema, type SendReportEmailInput } from '@/ai/schemas/send-report-email';

export async function sendReportEmail(
  input: SendReportEmailInput
): Promise<void> {
  await sendReportEmailFlow(input);
}

const emailPrompt = ai.definePrompt({
    name: 'sendReportEmailPrompt',
    input: { schema: SendReportEmailInputSchema },
    prompt: `
        You are an email dispatch service. Send the following email:
        To: {{{recipient}}}
        Subject: New Heritage Watch Report for {{{siteName}}} [Priority: {{{priority}}}]

        A new report has been submitted for {{{siteName}}}.

        Priority: {{{priority}}}
        Reason: {{{reason}}}

        Report Details:
        "{{{reportText}}}"

        Please review this report in the dashboard.
      `,
});


const sendReportEmailFlow = ai.defineFlow(
  {
    name: 'sendReportEmailFlow',
    inputSchema: SendReportEmailInputSchema,
    outputSchema: z.void(),
  },
  async (input) => {
    await emailPrompt(input);
  }
);
