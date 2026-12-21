import { NextResponse } from 'next/server';
import * as fs from 'fs';
import * as path from 'path';

export const dynamic = 'force-dynamic';

export async function GET() {
  const llmsPath = path.join(process.cwd(), 'public', 'llms.txt');
  const content = fs.existsSync(llmsPath)
    ? fs.readFileSync(llmsPath, 'utf-8')
    : '# Bethelmind Digital Solutions\n> https://www.bethelmindanalytics.com\n';

  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300, stale-while-revalidate=600',
    },
  });
}
