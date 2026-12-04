import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, HandHeart, Leaf, MapPin, Users, HeartHandshake, ShieldCheck, Sprout, Recycle, BookOpen, Mail } from "lucide-react";
import EventsSection from "./components/EventsSection";
import NewsletterForm from "./components/NewsletterForm";

const features = [
  { icon: CalendarDays, title: "Find something happening", text: "Browse upcoming activities and choose a cause that feels close to you." },
  { icon: Users, title: "Show up together", text: "Meet neighbours and volunteers who want to make the same kind of difference." },
  { icon: HandHeart, title: "Turn plans into action", text: "Create an event, invite others, and keep everyone on the same page." },
];

const gallery = [
  { image: "https://images.unsplash.com/photo-1599059813005-11265ba4b4ce?auto=format&fit=crop&w=900&q=80", title: "A helping hand", type: "Food distribution" },
  { image: "https://images.unsplash.com/photo-1544928938-6852c1925194?auto=format&fit=crop&w=900&q=80", title: "Greener streets", type: "Community gardening" },
  { image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=900&q=80", title: "Every contribution counts", type: "Community support" },
];

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#eaf7f3] dark:bg-[#102622]">
        <div className="pointer-events-none absolute -left-36 -top-40 h-[440px] w-[440px] rounded-full bg-[#bfe9dc]/70 blur-3xl dark:bg-teal-900/20" />
        <div className="pointer-events-none absolute -right-28 top-10 h-[400px] w-[400px] rounded-full bg-[#d9eee4]/90 blur-3xl dark:bg-emerald-900/20" />
        <div className="page-shell relative grid min-h-[570px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/75 px-3.5 py-2 text-xs font-bold text-teal-800 dark:border-teal-900 dark:bg-slate-900/70 dark:text-teal-200"><span className="h-2 w-2 rounded-full bg-teal-500" /> A community built around doing good</span>
            <h1 className="mt-6 text-4xl font-black leading-[1.12] tracking-[-.045em] text-[#143b34] sm:text-5xl lg:text-[3.8rem] dark:text-white">Gather for good.<br /><span className="text-teal-700 dark:text-teal-300">Grow together.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#55706a] sm:text-lg dark:text-slate-300">From a small neighbourhood clean-up to a city-wide donation drive, YouthCollab helps good people find each other and get things moving.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/upcoming-events" className="btn-primary">Explore events <ArrowUpRight className="h-4 w-4" /></Link><Link href="/create-event" className="btn-secondary border-teal-200 bg-white/60 dark:bg-slate-900/50">Create an event <ArrowRight className="h-4 w-4" /></Link></div>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-teal-900/10 pt-6 text-sm text-[#55706a] dark:border-white/10 dark:text-slate-300"><span className="inline-flex items-center gap-2"><HeartHandshake className="h-4 w-4 text-teal-700 dark:text-teal-300" /> Community-led</span><span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-teal-700 dark:text-teal-300" /> Local action</span><span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-teal-700 dark:text-teal-300" /> Open to everyone</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="absolute -right-3 -top-4 h-28 w-28 rounded-full border border-teal-300/70 dark:border-teal-700" />
            <div className="relative grid grid-cols-[1.15fr_.85fr] items-center gap-3 sm:gap-4">
              <div className="overflow-hidden rounded-[2rem] rounded-br-[5rem] shadow-2xl shadow-teal-900/15"><img src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1000&q=85" alt="Community volunteers joining hands" className="h-[350px] w-full object-cover sm:h-[425px]" /></div>
              <div className="space-y-3 sm:space-y-4"><div className="overflow-hidden rounded-[1.7rem] rounded-bl-[4rem] shadow-xl shadow-teal-900/10"><img src="https://images.unsplash.com/photo-1598335624134-5bceb5de202d?auto=format&fit=crop&w=700&q=85" alt="Volunteers planting a tree together" className="h-[190px] w-full object-cover sm:h-[235px]" /></div><div className="rounded-[1.7rem] bg-white p-4 shadow-xl shadow-teal-900/10 dark:bg-slate-900 sm:p-5"><span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><Sprout className="h-5 w-5" /></span><p className="mt-3 text-sm font-bold text-slate-900 dark:text-white">Every action matters.</p><p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">Start with one small step near you.</p></div></div>
            </div>
            <div className="absolute -bottom-5 left-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:left-8"><p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Better, together</p><p className="mt-1 text-sm font-extrabold text-teal-800 dark:text-teal-300">One community at a time</p></div>
          </div>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center"><p className="section-kicker">Why YouthCollab</p><h2 className="section-title">A simple way to make<br className="hidden sm:block" /> good intentions happen</h2><p className="section-description mx-auto">A little coordination can turn individual effort into something a whole community can feel.</p></div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{features.map(({ icon: Icon, title, text }, index) => <article key={title} className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900"><span className={`grid h-12 w-12 place-items-center rounded-2xl ${index === 0 ? "bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300" : index === 1 ? "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300" : "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300"}`}><Icon className="h-6 w-6" /></span><h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{text}</p></article>)}</div>
      </section>

      <EventsSection limit={6} />

      <section className="bg-[#eff7f4] py-16 dark:bg-[#10211e] sm:py-20">
        <div className="page-shell"><div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="section-kicker">Moments that matter</p><h2 className="section-title">Community in action</h2><p className="section-description">A few snapshots of the kind of difference people can make when they come together.</p></div><span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400"><HeartHandshake className="h-4 w-4 text-teal-700 dark:text-teal-300" /> Made possible by people like you</span></div><div className="grid gap-5 md:grid-cols-3">{gallery.map((item) => <article key={item.title} className="group relative h-72 overflow-hidden rounded-3xl bg-slate-200"><img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent" /><div className="absolute bottom-0 p-6"><p className="text-xs font-bold uppercase tracking-widest text-teal-200">{item.type}</p><h3 className="mt-2 text-xl font-bold text-white">{item.title}</h3></div></article>)}</div></div>
      </section>

      <section className="page-shell py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0d7568] px-6 py-12 text-white sm:px-12 sm:py-14"><div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[42px] border-white/10" /><div className="pointer-events-none absolute -bottom-36 left-1/3 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" /><div className="relative grid items-center gap-8 lg:grid-cols-[1fr_.9fr]"><div><span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold"><Mail className="h-3.5 w-3.5" /> Stay in the loop</span><h2 className="mt-5 max-w-lg text-3xl font-extrabold tracking-tight sm:text-4xl">Good things are happening. Hear about them.</h2><p className="mt-4 max-w-lg text-sm leading-7 text-teal-50/80">Get occasional updates and ideas for making a difference in your neighbourhood. No spam, just community-minded inspiration.</p></div><NewsletterForm /></div><p className="relative mt-4 text-xs text-teal-50/60">Newsletter preview only — subscription is not connected yet.</p></div>
      </section>
    </main>
  );
}
