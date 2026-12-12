import { NextResponse } from 'next/server';
import { BlogEngine } from '@/lib/blog/blogEngine';

export const dynamic = 'force-dynamic';

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const post = BlogEngine.getPostBySlug(slug);
    if (!post) {
      return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, post });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to load blog post';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
