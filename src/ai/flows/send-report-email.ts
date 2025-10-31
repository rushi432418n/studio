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

const sendReportEmailFlow = ai.defineFlow(
  {
    name: 'sendReportEmailFlow',
    inputSchema: SendReportEmailInputSchema,
    outputSchema: z.void(),
  },
  async (input) => {
    console.log(`
        "Email" sent:
        To: ${input.recipient}
        Subject: New Heritage Watch Report for ${input.siteName} [Priority: ${input.priority}]

        A new report has been submitted for ${input.siteName}.

        Priority: ${input.priority}
        Reason: ${input.reason}

        Report Details:
        "${input.reportText}"

        Please review this report in the dashboard.
      `);
  }
);
