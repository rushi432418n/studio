'use server';

import { prioritizeUserReports } from '@/ai/flows/prioritize-user-reports';
import { sendReportEmail } from '@/ai/flows/send-report-email';
import { sites } from '@/lib/data';
import { z } from 'zod';

const formSchema = z.object({
  reportText: z.string().min(10, 'Report must be at least 10 characters long.'),
  siteId: z.string(),
  reportFile: z.instanceof(File).optional(),
});

type PriorityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type FormState = {
  message: string;
  priority?: PriorityLevel;
  reason?: string;
  status: 'success' | 'error' | 'idle';
};

async function fileToDataURI(file: File) {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  return `data:${file.type};base64,${buffer.toString('base64')}`;
}

export async function submitReportAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    reportText: formData.get('reportText'),
    siteId: formData.get('siteId'),
    reportFile: formData.get('reportFile'),
  });

  if (!validatedFields.success) {
    return {
      message:
        validatedFields.error.flatten().fieldErrors.reportText?.[0] ||
        'Invalid form data. Please try again.',
      status: 'error',
    };
  }

  const { reportText, siteId, reportFile } = validatedFields.data;
  const site = sites.find((s) => s.id === siteId);

  try {
    const aiInput: { reportText: string; reportFiles?: string[] } = {
      reportText,
    };
    let attachment;

    if (reportFile && reportFile.size > 0) {
      const dataUri = await fileToDataURI(reportFile);
      aiInput.reportFiles = [dataUri];
      attachment = {
        filename: reportFile.name,
        content: dataUri.split(',')[1], // Pass only the base64 content
      };
    }

    const result = await prioritizeUserReports(aiInput);

    if (site) {
      await sendReportEmail({
        recipient: 'dolphineclass2024@gmail.com',
        siteName: site.name,
        reportText,
        priority: result.priority,
        reason: result.reason,
        attachment,
      });
    }

    return {
      message: 'Report submitted successfully and prioritized.',
      priority: result.priority as PriorityLevel,
      reason: result.reason,
      status: 'success',
    };
  } catch (error) {
    console.error('Error in submitReportAction:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return {
      message: `An error occurred during processing: ${errorMessage}`,
      status: 'error',
    };
  }
}
