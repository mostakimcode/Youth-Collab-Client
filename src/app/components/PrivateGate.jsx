"use client";

import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { authClient } from "@/app/lib/auth-client";

export default function PrivateGate({ children }) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <main className="page-shell flex min-h-[60vh] items-center justify-center">
        <div className="w-full max-w-sm animate-pulse space-y-4 rounded-3xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="skeleton mx-auto h-12 w-12 rounded-full" />
          <div className="skeleton mx-auto h-5 w-2/3" />
          <div className="skeleton mx-auto h-4 w-full" />
        </div>
      </main>
    );
  }

  if (!session?.user) {
    return (
      <main className="page-shell flex min-h-[65vh] items-center justify-center py-16">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><LockKeyhole className="h-6 w-6" /></span>
          <h1 className="mt-5 text-2xl font-bold text-slate-900 dark:text-white">Sign in to continue</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">This area is available to YouthCollab members. Sign in to access your events and account tools.</p>
          <Link href="/login" className="btn-primary mt-6 w-full">Go to login</Link>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">New here? <Link href="/register" className="font-semibold text-teal-700 hover:underline dark:text-teal-300">Create an account</Link></p>
        </div>
      </main>
    );
  }

  return children;
}
