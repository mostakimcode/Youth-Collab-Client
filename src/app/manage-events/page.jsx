"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, Edit3, MapPin, Plus, Trash2, X, AlertCircle } from "lucide-react";
import PrivateGate from "../components/PrivateGate";
import PageHeading from "../components/PageHeading";
import EventForm from "../components/EventForm";
import LoadingGrid from "../components/LoadingGrid";
import { apiFetch, formatEventDate } from "@/app/lib/api";
import { useToast } from "../components/ToastProvider";

function ManageEventsContent() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingEvent, setEditingEvent] = useState(null);
  const [deletingEvent, setDeletingEvent] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { showToast } = useToast();

  const loadEvents = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch("/my-events", { auth: true });
      setEvents(data.events || []);
    } catch (err) {
      setError(err.message || "Could not load your events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadEvents(); }, []);

  const handleUpdate = async (formData) => {
    if (!editingEvent) return;
    setSaving(true);
    try {
      const data = await apiFetch(`/events/${editingEvent._id}`, { method: "PUT", auth: true, body: JSON.stringify(formData) });
      setEvents((current) => current.map((event) => event._id === editingEvent._id ? data.event : event));
      setEditingEvent(null);
      showToast("Event details updated successfully.");
    } catch (err) {
      showToast(err.message || "Could not update the event.", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingEvent) return;
    setDeleting(true);
    try {
      await apiFetch(`/events/${deletingEvent._id}`, { method: "DELETE", auth: true });
      setEvents((current) => current.filter((event) => event._id !== deletingEvent._id));
      showToast("Event deleted. Its join records have also been removed.");
      setDeletingEvent(null);
    } catch (err) {
      showToast(err.message || "Could not delete the event.", "error");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main className="page-shell py-12 sm:py-16">
      <PageHeading eyebrow="Your organiser space" title="Manage events" description="Keep your event information up to date. Only you can edit or remove the events created from your account." action={<Link href="/create-event" className="btn-primary"><Plus className="h-4 w-4" /> Create event</Link>} />
      <div className="mt-9">{loading && <LoadingGrid count={3} />}{!loading && error && <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200">{error}<button onClick={loadEvents} className="ml-3 font-bold underline">Try again</button></div>}{!loading && !error && events.length === 0 && <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><CalendarDays className="h-6 w-6" /></span><h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">You haven't created an event yet</h2><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Start with an idea that could bring your neighbourhood together.</p><Link href="/create-event" className="btn-primary mt-5">Create your first event</Link></div>}{!loading && !error && events.length > 0 && <div className="grid gap-5 md:grid-cols-2">{events.map((event) => <article key={event._id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 sm:flex-row"><img src={event.imageUrl} alt={event.title} className="h-48 w-full object-cover sm:h-auto sm:w-44" /><div className="flex min-w-0 flex-1 flex-col p-5"><div className="flex items-center justify-between gap-3"><span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-200">{event.eventType}</span><span className="text-xs text-slate-400">{formatEventDate(event.eventDate)}</span></div><h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{event.title}</h2><p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400"><MapPin className="h-4 w-4" />{event.location}</p><div className="mt-auto flex gap-2 pt-5"><button onClick={() => setEditingEvent(event)} className="btn-secondary flex-1 !py-2"><Edit3 className="h-4 w-4" /> Edit</button><button onClick={() => setDeletingEvent(event)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 px-3 py-2 text-sm font-bold text-rose-600 transition hover:bg-rose-50 dark:border-rose-900 dark:hover:bg-rose-950/30"><Trash2 className="h-4 w-4" /><span className="hidden sm:inline">Delete</span></button></div></div></article>)}</div>}</div>

      {editingEvent && <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/55 p-4"><div className="my-8 w-full max-w-3xl rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900 sm:p-8"><div className="mb-6 flex items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-teal-700 dark:text-teal-300">Update event</p><h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">Make your changes</h2></div><button onClick={() => setEditingEvent(null)} className="icon-button" aria-label="Close edit form"><X className="h-5 w-5" /></button></div><EventForm key={editingEvent._id} initialData={editingEvent} onSubmit={handleUpdate} submitLabel="Save changes" busy={saving} /></div></div>}

      {deletingEvent && <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/55 p-4"><div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl dark:bg-slate-900"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/50"><AlertCircle className="h-6 w-6" /></span><h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Delete this event?</h2><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300"><strong>{deletingEvent.title}</strong> will be removed, along with its participant records. This action cannot be undone.</p><div className="mt-6 flex gap-3"><button onClick={() => setDeletingEvent(null)} disabled={deleting} className="btn-secondary flex-1">Keep event</button><button onClick={handleDelete} disabled={deleting} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-3 text-sm font-bold text-white hover:bg-rose-700 disabled:opacity-60">{deleting ? "Deleting..." : "Delete event"}</button></div></div></div>}
    </main>
  );
}

export default function ManageEventsPage() {
  return <PrivateGate><ManageEventsContent /></PrivateGate>;
}
