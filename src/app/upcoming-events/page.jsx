"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, CalendarDays } from "lucide-react";
import EventCard from "../components/EventCard";
import LoadingGrid from "../components/LoadingGrid";
import PageHeading from "../components/PageHeading";
import { apiFetch } from "@/app/lib/api";

const categories = ["All events", "Cleanup", "Plantation", "Donation", "Education", "Food Distribution", "Health Camp", "Animal Welfare", "Other"];

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All events");

  useEffect(() => {
    apiFetch("/events")
      .then((data) => setEvents(data.events || []))
      .catch((err) => setError(err.message || "Unable to load upcoming events."))
      .finally(() => setLoading(false));
  }, []);

  const filteredEvents = useMemo(() => events.filter((event) => {
    const matchesCategory = category === "All events" || event.eventType === category;
    const searchText = `${event.title} ${event.location} ${event.description}`.toLowerCase();
    return matchesCategory && searchText.includes(search.toLowerCase().trim());
  }), [events, category, search]);

  return (
    <main className="page-shell py-12 sm:py-16">
      <PageHeading eyebrow="Find your place to help" title="Upcoming events" description="Explore community activities, meet the people behind them, and choose a good thing to be part of." action={<span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-200"><CalendarDays className="h-4 w-4" /> {events.length} upcoming {events.length === 1 ? "event" : "events"}</span>} />
      <div className="mt-9 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
        <div className="relative flex-1"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by event or location" className="form-input !pl-11" /></div>
        <div className="flex items-center gap-2 sm:w-64"><SlidersHorizontal className="h-4 w-4 shrink-0 text-slate-400" /><select value={category} onChange={(e) => setCategory(e.target.value)} className="form-input"><option value="All events">All event types</option>{categories.slice(1).map((type) => <option key={type} value={type}>{type}</option>)}</select></div>
      </div>
      <div className="mt-8">{loading && <LoadingGrid count={6} />}{!loading && error && <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200">{error}</div>}{!loading && !error && filteredEvents.length > 0 && <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filteredEvents.map((event) => <EventCard key={event._id} event={event} />)}</div>}{!loading && !error && filteredEvents.length === 0 && <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><Search className="h-6 w-6" /></div><h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">No matching events</h2><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Try another search or choose a different event type.</p><button onClick={() => { setSearch(""); setCategory("All events"); }} className="btn-secondary mt-5">Clear filters</button></div>}</div>
    </main>
  );
}
