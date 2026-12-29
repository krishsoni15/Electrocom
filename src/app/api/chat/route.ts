import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { retrieveKnowledgeBundle } from '@/lib/rag/retriever';
import { generateGroundedAnswer } from '@/lib/rag/adapter';

const ChatRequestSchema = z.object({
  query: z.string().min(1).max(1200),
  productFilter: z.string().optional(),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(2000),
      })
    )
    .max(10)
    .optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = ChatRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid request payload', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { query, productFilter, history } = parsed.data;
    const bundle = retrieveKnowledgeBundle(query, {
      topK: 7,
      productFilter: productFilter || 'ALL',
    });

    const result = await generateGroundedAnswer(query, bundle.chunks, history || [], {
      pricing: bundle.pricing,
      subqueries: bundle.subqueries,
    });

    // Return ONLY sources actually used in the answer, deduplicated by URL, renumbered 1..N
    const seenUrls = new Set<string>();
    const citations = result.usedSourceIndices
      .map((oneBased) => bundle.chunks[oneBased - 1])
      .filter((c) => {
        if (!c) return false;
        const key = `${c.sourceUrl}#${c.id}`;
        if (seenUrls.has(key)) return false;
        seenUrls.add(key);
        return true;
      })
      .map((c, idx) => ({
        id: c.id,
        index: idx + 1,
        title: c.title,
        product: c.product,
        section: c.section,
        category: c.category,
        sourceUrl: c.sourceUrl,
        documentType: c.documentType,
        excerpt: c.content.slice(0, 220),
      }));

    const isDev = process.env.NODE_ENV !== 'production';
    const payload: Record<string, unknown> = {
      answer: result.answer,
      provider: isDev ? result.provider : result.isFallback ? 'offline_knowledge' : 'verified_ai',
      isFallback: result.isFallback,
      notice: result.notice || null,
      citations,
      retrievedCount: bundle.chunks.length,
      pricing: bundle.pricing,
    };

    // Include retrieval debug trace ONLY in development
    if (isDev) {
      payload.debug = {
        ...bundle.debug,
        incompleteDetected: Boolean(result.incompleteDetected),
        sourcesActuallyCited: citations.map((c) => c.id),
      };
    }

    return NextResponse.json(payload);
  } catch (err) {
    console.error('Chat API error:', err);
    return NextResponse.json(
      { error: 'Unable to process chat request safely.' },
      { status: 500 }
    );
  }
}
