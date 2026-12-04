import Link from "next/link";
import { CalendarDays, MapPin, ArrowUpRight } from "lucide-react";
import { formatEventDate } from "@/app/lib/api";

const fallbackImage = "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=80";

export default function EventCard({ event }) {
  return (
    <article className="event-card group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <Link href={`/events/${event._id}`} className="relative block h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img src={event.imageUrl || fallbackImage} alt={event.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" onError={(e) => { e.currentTarget.src = fallbackImage; }} />
        <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/95 px-3 py-1 text-xs font-semibold text-teal-800 shadow-sm">{event.eventType}</span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs font-medium text-teal-700 dark:text-teal-300"><CalendarDays className="h-4 w-4" />{formatEventDate(event.eventDate)}</div>
        <h3 className="mt-3 line-clamp-2 text-lg font-bold text-slate-900 dark:text-white">{event.title}</h3>
        <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><MapPin className="h-4 w-4 shrink-0" /><span className="truncate">{event.location}</span></p>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{event.description}</p>
        <div className="mt-auto pt-5">
          <Link href={`/events/${event._id}`} className="flex w-full items-center justify-center gap-2 rounded-xl border border-teal-200 px-4 py-2.5 text-sm font-semibold text-teal-800 transition hover:border-teal-700 hover:bg-teal-700 hover:text-white dark:border-teal-800 dark:text-teal-300 dark:hover:bg-teal-600 dark:hover:text-white">View event <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </article>
  );
}
