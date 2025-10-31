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
  "Email" sent:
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
    const { text } = await emailPrompt(input);
    // In a real app, you would integrate an email sending service here.
    // For now, we'll just log the generated email content to the console.
    console.log(text);
  }
);
