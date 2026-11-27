import type { NextRequest } from 'next/server';
import { handleChat } from '@/lib/server/chat';

// Sagi sohbeti → n8n
export const POST = (req: NextRequest) => handleChat(req);
