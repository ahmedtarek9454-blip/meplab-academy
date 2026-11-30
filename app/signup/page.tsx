import AuthForm from '@/components/AuthForm';

export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  return <AuthForm mode="signup" sp={sp} />;
}
