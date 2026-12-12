import { NextResponse } from 'next/server';
import { BlogEngine } from '@/lib/blog/blogEngine';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const posts = BlogEngine.getAllPosts();
    const categories: Record<string, number> = {};
    for (const post of posts) {
      categories[post.category] = (categories[post.category] || 0) + 1;
    }
    return NextResponse.json({
      success: true,
      total_posts: posts.length,
      categories,
      tracked_views_note: 'Real-time client view telemetry only; zero simulated baselines.',
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Analytics error';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
