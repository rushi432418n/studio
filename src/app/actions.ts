'use server';

import { prioritizeUserReports } from '@/ai/flows/prioritize-user-reports';
import { sendReportEmail } from '@/ai/flows/send-report-email';
import { sites } from '@/lib/data';
import { z } from 'zod';

const formSchema = z.object({
  reportText: z.string().min(10, 'Report must be at least 10 characters long.'),
  siteId: z.string(),
});

type PriorityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type FormState = {
  message: string;
  priority?: PriorityLevel;
  reason?: string;
  status: 'success' | 'error' | 'idle';
};

export async function submitReportAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    reportText: formData.get('reportText'),
    siteId: formData.get('siteId'),
  });

  if (!validatedFields.success) {
    return {
      message:
        validatedFields.error.flatten().fieldErrors.reportText?.[0] ||
        'Invalid form data. Please try again.',
      status: 'error',
    };
  }

  const { reportText, siteId } = validatedFields.data;
  const site = sites.find((s) => s.id === siteId);

  try {
    const result = await prioritizeUserReports({ reportText });

    if (site) {
      // The sendReportEmail flow is now designed to handle sending the email.
      // It will use the RESEND_API_KEY from your .env file.
      await sendReportEmail({
        recipient: 'dolphineclass2024@gmail.com',
        siteName: site.name,
        reportText,
        priority: result.priority,
        reason: result.reason,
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
    // Provide a more specific error message if possible
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return {
      message: `An error occurred during processing: ${errorMessage}`,
      status: 'error',
    };
  }
}
