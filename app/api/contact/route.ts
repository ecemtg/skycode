import type { NextRequest } from 'next/server';
import { handleForm } from '@/lib/server/handle';
import { validateContact } from '@/lib/server/validate';

// Form 2 (iletişim mesajı) → n8n
export const POST = (req: NextRequest) => handleForm(req, 'contact', process.env.N8N_CONTACT_WEBHOOK_URL, validateContact);
