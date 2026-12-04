"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, RefreshCw } from "lucide-react";
import EventCard from "./EventCard";
import LoadingGrid from "./LoadingGrid";
import { apiFetch } from "@/app/lib/api";

export default function EventsSection({ limit = 6, showViewAll = true }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadEvents = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch(`/events?limit=${limit}`);
      setEvents(data.events || []);
    } catch (err) {
      setError(err.message || "Could not load events right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadEvents(); }, [limit]);

  return (
    <section className="page-shell py-16 sm:py-20">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="section-kicker">Find your next good thing</p><h2 className="section-title">Upcoming events</h2><p className="section-description">Meet people nearby and take part in work that matters.</p></div>
        {showViewAll && <Link href="/upcoming-events" className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:gap-3 dark:text-teal-300">Explore all events <ArrowRight className="h-4 w-4" /></Link>}
      </div>
      {loading && <LoadingGrid count={limit} />}
      {!loading && error && <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center dark:border-rose-900 dark:bg-rose-950/30"><p className="font-semibold text-rose-800 dark:text-rose-200">We couldn't load the events.</p><p className="mt-2 text-sm text-rose-700 dark:text-rose-300">{error}</p><button onClick={loadEvents} className="btn-secondary mt-4"><RefreshCw className="h-4 w-4" /> Try again</button></div>}
      {!loading && !error && events.length === 0 && <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900"><h3 className="text-lg font-bold text-slate-900 dark:text-white">No upcoming events yet</h3><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Be the first to add something good to the calendar.</p><Link href="/create-event" className="btn-primary mt-5">Create an event</Link></div>}
      {!loading && !error && events.length > 0 && <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{events.map((event) => <EventCard key={event._id} event={event} />)}</div>}
    </section>
  );
}
