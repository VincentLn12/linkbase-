import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';

import { ProfileView } from '@/components/profile/profile-view';
import { getPublicProfile } from '@/lib/db/profile';
import { handleSchema } from '@/lib/validation/handle';

/**
 * With Cache Components an unlisted param normally gets a streamed App Shell, which
 * starts the response with 200 before notFound() can run. 'navigation' makes the first
 * request wait for the complete page instead, so an unknown handle gets a real 404 and
 * a mixed-case handle a real redirect. It also fails the build if uncached data sneaks in.
 */
export const ensureStatic = 'navigation';

/** Required by 'navigation'. The placeholder fails handleSchema, so the build never queries the database. */
export function generateStaticParams() {
  return [{ handle: '__placeholder__' }];
}

async function loadProfile(rawHandle: string) {
  const parsed = handleSchema.safeParse(decodeURIComponent(rawHandle));
  if (!parsed.success) {
    notFound();
  }
  // Stored handles are lowercase; send /user/Maya to /user/maya.
  if (parsed.data !== rawHandle) {
    redirect(`/user/${parsed.data}`);
  }
  const profile = await getPublicProfile(parsed.data);
  if (!profile) {
    notFound();
  }
  return profile;
}

export async function generateMetadata({ params }: PageProps<'/user/[handle]'>): Promise<Metadata> {
  const { handle } = await params;
  const parsed = handleSchema.safeParse(decodeURIComponent(handle));
  const profile = parsed.success ? await getPublicProfile(parsed.data) : null;
  if (!profile) {
    return { title: 'Page not found — Linkbase' };
  }
  return {
    title: `@${profile.handle} on Linkbase`,
    description: `All of @${profile.handle}'s links in one place.`,
    // The production static output can serve /user/Maya without the redirect below,
    // so the canonical URL keeps search engines on the lowercase address.
    alternates: { canonical: `/user/${profile.handle}` },
  };
}

export default async function PublicProfilePage({ params }: PageProps<'/user/[handle]'>) {
  const { handle } = await params;
  const profile = await loadProfile(handle);
  return <ProfileView profile={profile} />;
}
