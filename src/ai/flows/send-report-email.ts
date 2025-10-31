'use server';

/**
 * @fileOverview A flow that sends an email notification for a user report.
 *
 * - sendReportEmail - A function that sends an email with the report details.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { SendReportEmailInputSchema, type SendReportEmailInput } from '@/ai/schemas/send-report-email';
import { Resend } from 'resend';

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
    if (!process.env.RESEND_API_KEY) {
      console.log('RESEND_API_KEY is not set. Skipping email sending and logging to console.');
      console.log('Email content:');
      console.log(`To: ${input.recipient}`);
      console.log(`Subject: New Heritage Watch Report for ${input.siteName} [Priority: ${input.priority}]`);
      console.log(`Body: A new report has been submitted for ${input.siteName}.
      
Priority: ${input.priority}
Reason: ${input.reason}
Report Details: "${input.reportText}"

Please review this report in the dashboard.`);
      return;
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const subject = `New Heritage Watch Report for ${input.siteName} [Priority: ${input.priority}]`;
    const body = `A new report has been submitted for ${input.siteName}.

Priority: ${input.priority}
Reason: ${input.reason}

Report Details:
"${input.reportText}"

Please review this report in the dashboard.`;

    try {
      await resend.emails.send({
        from: 'Heritage Watch <onboarding@resend.dev>', // You must verify a domain with Resend to use a custom 'from' address.
        to: input.recipient,
        subject: subject,
        text: body,
      });
      console.log('Report email sent successfully.');
    } catch (error) {
      console.error('Failed to send email:', error);
      // We will not throw an error here, so the user experience is not interrupted.
      // The report is still saved.
    }
  }
);
