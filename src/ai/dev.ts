import { config } from 'dotenv';
config();

import '@/ai/flows/adjust-routes-real-time.ts';
import '@/ai/flows/optimize-cab-pooling.ts';
import '@/ai/flows/predict-employee-no-shows.ts';