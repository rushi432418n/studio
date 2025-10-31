import { z } from 'genkit';

const AttachmentSchema = z.object({
  filename: z.string().describe('The name of the file.'),
  content: z.string().describe('The Base64-encoded content of the file.'),
}).optional();

export const SendReportEmailInputSchema = z.object({
  recipient: z.string().email().describe('The email address of the recipient.'),
  siteName: z.string().describe('The name of the heritage site.'),
  reportText: z.string().describe('The content of the user report.'),
  priority: z.string().describe('The priority of the report.'),
  reason: z.string().describe('The reason for the priority.'),
  attachment: AttachmentSchema,
});
export type SendReportEmailInput = z.infer<typeof SendReportEmailInputSchema>;
