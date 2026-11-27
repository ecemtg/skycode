import type { NextRequest } from 'next/server';
import { handleForm } from '@/lib/server/handle';
import { validateOrder } from '@/lib/server/validate';

// Form 1 (danışmanlık talebi) → n8n
export const POST = (req: NextRequest) => handleForm(req, 'order', process.env.N8N_ORDER_WEBHOOK_URL, validateOrder);
