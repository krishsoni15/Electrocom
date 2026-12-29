import { NextRequest, NextResponse } from 'next/server';
import { retrieveKnowledge, loadKnowledgeBase } from '@/lib/rag/retriever';
import fs from 'node:fs';
import path from 'node:path';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q') || '';
  const product = searchParams.get('product') || 'ALL';
  const type = searchParams.get('type') || 'all';

  if (type === 'faqs') {
    const faqPath = path.join(process.cwd(), 'data', 'faqs.json');
    if (!fs.existsSync(faqPath)) {
      return NextResponse.json({ faqs: [], total: 0 });
    }
    const allFaqs = JSON.parse(fs.readFileSync(faqPath, 'utf8')) as Array<{
      id: string;
      question: string;
      answer: string;
      category: string;
      product: string;
      sourceUrl: string;
    }>;

    const queryLower = q.toLowerCase().trim();
    const filtered = allFaqs.filter((f) => {
      const prodMatch = product === 'ALL' || f.product.toLowerCase() === product.toLowerCase();
      const textMatch =
        !queryLower ||
        f.question.toLowerCase().includes(queryLower) ||
        f.answer.toLowerCase().includes(queryLower) ||
        f.category.toLowerCase().includes(queryLower);
      return prodMatch && textMatch;
    });

    return NextResponse.json({ faqs: filtered, total: filtered.length });
  }

  if (type === 'stats') {
    const reportPath = path.join(process.cwd(), 'data', 'ingestion-report.json');
    if (fs.existsSync(reportPath)) {
      return NextResponse.json(JSON.parse(fs.readFileSync(reportPath, 'utf8')));
    }
    return NextResponse.json({ totalChunks: loadKnowledgeBase().length });
  }

  const results = q ? retrieveKnowledge(q, { topK: 10, productFilter: product }) : [];
  return NextResponse.json({ results, total: results.length });
}

