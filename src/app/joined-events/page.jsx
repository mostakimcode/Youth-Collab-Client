"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarCheck, MapPin, ArrowUpRight } from "lucide-react";
import PrivateGate from "../components/PrivateGate";
import PageHeading from "../components/PageHeading";
import LoadingGrid from "../components/LoadingGrid";
import { apiFetch, formatEventDate } from "@/app/lib/api";
import { useToast } from "../components/ToastProvider";

function JoinedEventsContent() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { showToast } = useToast();

  const loadEvents = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch("/joined-events", { auth: true });
      setEvents(data.events || []);
    } catch (err) {
      setError(err.message || "Could not load joined events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadEvents(); }, []);

  const handleLeave = async (eventId) => {
    try {
      await apiFetch(`/events/${eventId}/join`, { method: "DELETE", auth: true });
      setEvents((current) => current.filter((event) => event._id !== eventId));
      showToast("You have left the event.");
    } catch (err) {
      showToast(err.message || "Could not leave the event.", "error");
    }
  };

  return (
    <main className="page-shell py-12 sm:py-16">
      <PageHeading eyebrow="Your commitments" title="Joined events" description="The activities you signed up for, sorted by date so you can keep the next one in view." action={<span className="rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-200">{events.length} joined</span>} />
      <div className="mt-9">{loading && <LoadingGrid count={3} />}{!loading && error && <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200">{error}<button onClick={loadEvents} className="ml-3 font-bold underline">Try again</button></div>}{!loading && !error && events.length === 0 && <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><CalendarCheck className="h-6 w-6" /></span><h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">Nothing on your calendar yet</h2><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Find an event that matters to you and join the team.</p><Link href="/upcoming-events" className="btn-primary mt-5">Explore events <ArrowUpRight className="h-4 w-4" /></Link></div>}{!loading && !error && events.length > 0 && <div className="space-y-4">{events.map((event) => <article key={event._id} className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center"><img src={event.imageUrl} alt={event.title} className="h-44 w-full rounded-xl object-cover sm:h-28 sm:w-40" /><div className="min-w-0 flex-1"><span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">{event.eventType}</span><h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">{event.title}</h2><div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400"><span className="inline-flex items-center gap-1.5"><CalendarCheck className="h-4 w-4" />{formatEventDate(event.eventDate)}</span><span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{event.location}</span></div></div><div className="flex gap-2 sm:flex-col"><Link href={`/events/${event._id}`} className="btn-primary flex-1 !py-2 sm:flex-none">View details</Link><button onClick={() => handleLeave(event._id)} className="btn-secondary flex-1 !py-2 sm:flex-none">Leave</button></div></article>)}</div>}</div>
    </main>
  );
}

export default function JoinedEventsPage() {
  return <PrivateGate><JoinedEventsContent /></PrivateGate>;
}
