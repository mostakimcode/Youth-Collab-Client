"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ClipboardPlus } from "lucide-react";
import PrivateGate from "../components/PrivateGate";
import EventForm from "../components/EventForm";
import PageHeading from "../components/PageHeading";
import { apiFetch } from "@/app/lib/api";
import { useToast } from "../components/ToastProvider";

function CreateEventForm() {
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const { showToast } = useToast();

  const handleCreate = async (formData) => {
    setBusy(true);
    try {
      await apiFetch("/events", { method: "POST", auth: true, body: JSON.stringify(formData) });
      showToast("Your event has been published. Thanks for bringing people together!");
      router.push("/upcoming-events");
    } catch (error) {
      showToast(error.message || "The event could not be created.", "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="page-shell max-w-4xl py-12 sm:py-16">
      <Link href="/upcoming-events" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-300"><ArrowLeft className="h-4 w-4" /> Back to events</Link>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-9">
        <PageHeading eyebrow="Bring people together" title="Create a community event" description="Share a clear plan so volunteers know what the activity is about, where to meet, and when to show up." />
        <div className="my-8 flex items-start gap-3 rounded-2xl bg-teal-50 p-4 text-sm leading-6 text-teal-900 dark:bg-teal-950/50 dark:text-teal-100"><ClipboardPlus className="mt-0.5 h-5 w-5 shrink-0" /><p>Every event is linked to your account. You can update or remove the events you create from Manage Events.</p></div>
        <EventForm onSubmit={handleCreate} busy={busy} />
      </div>
    </main>
  );
}

export default function CreateEventPage() {
  return <PrivateGate><CreateEventForm /></PrivateGate>;
}
