"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CalendarDays, CheckCircle2, Clock3, HeartHandshake, MapPin, Users } from "lucide-react";
import { authClient } from "@/app/lib/auth-client";
import { apiFetch, formatEventDate } from "@/app/lib/api";
import LoadingGrid from "@/app/components/LoadingGrid";
import { useToast } from "@/app/components/ToastProvider";

export default function EventDetailsPage() {
  const params = useParams();
  const eventId = params.id;
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const { showToast } = useToast();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [joining, setJoining] = useState(false);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    let active = true;
    apiFetch(`/events/${eventId}`)
      .then((data) => { if (active) setEvent(data.event); })
      .catch((err) => { if (active) setError(err.message || "This event could not be found."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [eventId]);

  useEffect(() => {
    if (!session?.user || !eventId) return;
    apiFetch(`/events/${eventId}/join-status`, { auth: true })
      .then((data) => setJoined(Boolean(data.joined)))
      .catch(() => {});
  }, [session?.user, eventId]);

  const handleJoin = async () => {
    if (!session?.user) {
      router.push(`/login?next=${encodeURIComponent(`/events/${eventId}`)}`);
      return;
    }
    setJoining(true);
    try {
      const data = await apiFetch(`/events/${eventId}/join`, { method: "POST", auth: true });
      setJoined(true);
      setEvent((current) => ({ ...current, joinedCount: data.joinedCount ?? (current.joinedCount || 0) + 1 }));
      showToast("You're on the list. Thanks for joining this event!");
    } catch (err) {
      showToast(err.message || "Could not join this event.", "error");
    } finally {
      setJoining(false);
    }
  };

  if (loading) return <main className="page-shell py-16"><LoadingGrid count={1} /></main>;
  if (error || !event) return <main className="page-shell py-20 text-center"><h1 className="text-2xl font-bold text-slate-900 dark:text-white">Event not available</h1><p className="mt-2 text-sm text-slate-500">{error || "The event may have been removed."}</p><Link href="/upcoming-events" className="btn-primary mt-6">Browse events</Link></main>;

  const isCreator = session?.user?.id && session.user.id === event.createdById;
  const isPast = new Date(event.eventDate).getTime() <= Date.now();

  return (
    <main className="page-shell max-w-5xl py-10 sm:py-14">
      <Link href="/upcoming-events" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-300"><ArrowLeft className="h-4 w-4" /> All upcoming events</Link>
      <article className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="relative h-[260px] sm:h-[420px]"><img src={event.imageUrl} alt={event.title} className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" /><div className="absolute bottom-0 p-6 text-white sm:p-10"><span className="rounded-full bg-white/20 px-3 py-1.5 text-xs font-bold backdrop-blur">{event.eventType}</span><h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">{event.title}</h1><p className="mt-3 flex items-center gap-2 text-sm text-white/90"><MapPin className="h-4 w-4" />{event.location}</p></div></div>
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_300px]">
          <div><h2 className="text-xl font-bold text-slate-900 dark:text-white">About this event</h2><p className="mt-4 whitespace-pre-line text-sm leading-8 text-slate-600 dark:text-slate-300">{event.description}</p><div className="mt-8 rounded-2xl bg-[#eff8f5] p-5 dark:bg-[#112a25]"><div className="flex items-center gap-2 text-sm font-bold text-teal-900 dark:text-teal-200"><HeartHandshake className="h-5 w-5" /> A note for volunteers</div><p className="mt-2 text-sm leading-6 text-teal-900/75 dark:text-teal-100/75">Please arrive a little early and follow the organiser's instructions. Bring a friend along if you can.</p></div></div>
          <aside className="h-fit rounded-2xl border border-slate-200 p-5 dark:border-slate-700"><p className="text-xs font-bold uppercase tracking-[.15em] text-slate-400">Event details</p><div className="mt-5 space-y-5"><div className="flex gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><CalendarDays className="h-5 w-5" /></span><div><p className="text-xs text-slate-500 dark:text-slate-400">Date</p><p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{formatEventDate(event.eventDate, { weekday: "long" })}</p></div></div><div className="flex gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><MapPin className="h-5 w-5" /></span><div><p className="text-xs text-slate-500 dark:text-slate-400">Location</p><p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{event.location}</p></div></div><div className="flex gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><Users className="h-5 w-5" /></span><div><p className="text-xs text-slate-500 dark:text-slate-400">People joined</p><p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{event.joinedCount || 0} {event.joinedCount === 1 ? "person" : "people"}</p></div></div><div className="flex gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><Clock3 className="h-5 w-5" /></span><div><p className="text-xs text-slate-500 dark:text-slate-400">Organised by</p><p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{event.createdByName || "Community member"}</p></div></div></div>
            <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">{isCreator ? <p className="rounded-xl bg-slate-50 p-3 text-center text-xs font-medium leading-5 text-slate-600 dark:bg-slate-800 dark:text-slate-300">You created this event. Manage it from your profile menu.</p> : joined ? <div className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"><CheckCircle2 className="h-4 w-4" /> You're joining this event</div> : <button onClick={handleJoin} disabled={joining || isPast || isPending} className="btn-primary w-full">{joining ? "Joining..." : isPast ? "Event has passed" : "Join this event"}</button>}{!session?.user && !isPast && <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">You'll need an account to join.</p>}</div>
          </aside>
        </div>
      </article>
    </main>
  );
}
