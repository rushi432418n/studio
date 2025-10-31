import { config } from 'dotenv';
config();

import '@/ai/flows/prioritize-user-reports.ts';
import '@/ai/flows/send-report-email.ts';
import '@/ai/schemas/send-report-email.ts';
