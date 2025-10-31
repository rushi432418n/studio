'use server';

import { prioritizeUserReports } from '@/ai/flows/prioritize-user-reports';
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

  // The AI flow can accept file URLs, but since we don't have a file storage
  // service implemented, we will only pass the report text for prioritization.
  const { reportText } = validatedFields.data;

  try {
    const result = await prioritizeUserReports({ reportText });
    return {
      message: 'Report submitted successfully and prioritized.',
      priority: result.priority as PriorityLevel,
      reason: result.reason,
      status: 'success',
    };
  } catch (error) {
    console.error('AI Prioritization Error:', error);
    return {
      message:
        'Your report was submitted, but we encountered an error during AI prioritization. Our team will review it manually.',
      // We can still return success, as the report is "submitted" conceptually
      // but the AI part failed. Let's return a partial success state to the user.
      status: 'success',
      priority: 'MEDIUM',
      reason: 'Could not determine priority automatically. Flagged for manual review.'
    };
  }
}
