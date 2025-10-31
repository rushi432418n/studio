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
    const { recipient, siteName, priority, reason, reportText, attachment } = input;

    const fromAddress = 'Heritage Watch <onboarding@resend.dev>';
    const subject = `New Heritage Watch Report for ${siteName} [Priority: ${priority}]`;
    const body = `A new report has been submitted for ${siteName}.

Priority: ${priority}
Reason: ${reason}

Report Details:
"${reportText}"

Please review this report in the dashboard.`;

    if (!process.env.RESEND_API_KEY) {
      console.log('RESEND_API_KEY is not set. Skipping email sending and logging to console instead.');
      console.log('--- Email Content ---');
      console.log(`To: ${recipient}`);
      console.log(`From: ${fromAddress}`);
      console.log(`Subject: ${subject}`);
      console.log(`Body: ${body}`);
      if (attachment) {
        console.log(`Attachment: ${attachment.filename}`);
      }
      console.log('---------------------');
      return;
    }

    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      
      const attachments = [];
      if (attachment?.content) {
        attachments.push({
          filename: attachment.filename,
          // This is the critical fix: converting the Base64 string to a Buffer.
          content: Buffer.from(attachment.content, 'base64'),
        });
      }

      await resend.emails.send({
        from: fromAddress,
        to: recipient,
        subject: subject,
        text: body,
        attachments: attachments.length > 0 ? attachments : undefined,
      });
      console.log('Report email sent successfully via Resend.');
    } catch (error) {
      console.error('Failed to send email via Resend:', error);
      // We are choosing not to throw an error here to prevent interrupting the user experience.
      // The primary action (saving the report) is considered successful.
      // For debugging, we can re-throw in a dev environment.
      if (process.env.NODE_ENV === 'development') {
        throw new Error(`Failed to send email: ${(error as Error).message}`);
      }
    }
  }
);
