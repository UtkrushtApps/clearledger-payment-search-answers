import { pino } from 'pino';
import { runtime } from '../config/runtime.js';

export const logger = pino({ level: runtime.logLevel });
